import { GAME_END_DAY } from "./mailCalendar.js?v=066569730f10";
import { DAY_MINUTES } from "./types.js?v=066569730f10";
export const BANK_OPEN_MONTH = 2;
export const BANK_MAX_CENTS = 3_000_000;
export const BANK_TERMS = [6, 12, 24];
const MONTH_MINUTES = 30 * DAY_MINUTES;
const LAST_CLOSING = GAME_END_DAY / 30 - 1;
const MONTHLY_RATE = .01;
const LATE_RATE = .01;
export function bankMonth(s) {
    return Math.floor(s.totalMinutes / MONTH_MINUTES);
}
function validTerm(term) {
    return BANK_TERMS.some(option => option === term);
}
function contractTotal(principal, term) {
    return principal + Math.round(principal * term * MONTHLY_RATE);
}
function installment(principal, term, index) {
    const total = contractTotal(principal, term);
    const payment = Math.floor(total / term) + (index === term - 1 ? total % term : 0);
    const capital = Math.floor(principal * (index + 1) / term) - Math.floor(principal * index / term);
    return { capital, interest: payment - capital };
}
export function bankUnavailableReason(s) {
    if (bankMonth(s) < BANK_OPEN_MONTH)
        return "O banco abre em março de 1998.";
    if (s.bank?.loan)
        return "Quite o contrato atual para simular outro empréstimo.";
    if (bankMonth(s) + BANK_TERMS[0] > LAST_CLOSING)
        return "O calendário termina antes de completar um novo contrato.";
    return null;
}
export function quoteBankLoan(s, principal, term) {
    if (bankUnavailableReason(s) || !validTerm(term) || !Number.isSafeInteger(principal) || principal < 100 || principal > BANK_MAX_CENTS)
        return null;
    const firstClosing = bankMonth(s) + 1;
    if (firstClosing + term - 1 > LAST_CLOSING)
        return null;
    const total = contractTotal(principal, term);
    const firstPayment = Math.floor(total / term);
    return { principal, term, total, firstPayment, lastPayment: firstPayment + total % term, firstClosing };
}
export function takeBankLoan(s, principal, term, firstClosing) {
    const offer = quoteBankLoan(s, principal, term);
    if (!offer || offer.firstClosing !== firstClosing)
        return { ok: false, message: bankUnavailableReason(s) ?? "A proposta expirou ou é inválida. Simule de novo." };
    const bank = s.bank ?? { borrowed: 0, principalPaid: 0 };
    bank.borrowed += offer.principal;
    s.bank = bank;
    bank.loan = { principal: offer.principal, term: offer.term, firstClosing, billed: 0, overduePrincipal: 0, overdueInterest: 0 };
    s.cash += offer.principal / 100;
    return { ok: true, message: "Empréstimo contratado. O valor entrou no caixa." };
}
function overdue(loan) {
    return loan.overduePrincipal + loan.overdueInterest;
}
function lateCharge(loan) {
    return Math.round(overdue(loan) * LATE_RATE);
}
function futureBalance(loan) {
    if (loan.billed === loan.term)
        return 0;
    const total = contractTotal(loan.principal, loan.term);
    return total - Math.floor(total / loan.term) * loan.billed;
}
export function bankDebt(s) {
    const loan = s.bank?.loan;
    if (!loan)
        return null;
    const scheduled = loan.billed < loan.term ? installment(loan.principal, loan.term, loan.billed) : null;
    return { remaining: futureBalance(loan) + overdue(loan), overdue: overdue(loan),
        nextClosing: scheduled ? loan.firstClosing + loan.billed : null,
        nextPayment: scheduled ? scheduled.capital + scheduled.interest : 0,
        canPayOverdue: overdue(loan) > 0 && Math.round(s.cash * 100) >= overdue(loan) };
}
export function bankClosingProvision(s) {
    const loan = s.bank?.loan;
    if (!loan)
        return 0;
    const scheduled = loan.billed < loan.term ? installment(loan.principal, loan.term, loan.billed) : null;
    return (overdue(loan) + lateCharge(loan) + (scheduled ? scheduled.capital + scheduled.interest : 0)) / 100;
}
export function payBankOverdue(s) {
    const bank = s.bank, loan = bank?.loan;
    if (!bank || !loan || overdue(loan) === 0)
        return { ok: false, message: "Nenhuma parcela vencida para pagar." };
    if (Math.round(s.cash * 100) < overdue(loan))
        return { ok: false, message: "Caixa insuficiente para regularizar o atraso." };
    s.cash -= overdue(loan) / 100;
    s.expenses += loan.overdueInterest / 100;
    bank.principalPaid += loan.overduePrincipal;
    loan.overduePrincipal = 0;
    loan.overdueInterest = 0;
    if (loan.billed === loan.term)
        delete bank.loan;
    return { ok: true, message: bank.loan ? "Pagamento ao banco registrado." : "Empréstimo quitado." };
}
/** Called once at the monthly close, after operating bills. */
export function closeBankMonth(s) {
    const loan = s.bank?.loan;
    if (!loan)
        return null;
    loan.overdueInterest += lateCharge(loan);
    if (loan.billed < loan.term && bankMonth(s) === loan.firstClosing + loan.billed) {
        const payment = installment(loan.principal, loan.term, loan.billed);
        loan.overduePrincipal += payment.capital;
        loan.overdueInterest += payment.interest;
        loan.billed++;
    }
    return overdue(loan) > 0 ? payBankOverdue(s) : null;
}
export function validBankAccount(value, minutes) {
    if (value === undefined)
        return true;
    if (!value || typeof value !== "object" || Array.isArray(value) || !Number.isFinite(minutes))
        return false;
    const { borrowed, principalPaid, loan } = value;
    const nonnegative = (n) => Number.isSafeInteger(n) && n >= 0;
    const month = Math.floor(minutes / MONTH_MINUTES);
    if (month < BANK_OPEN_MONTH || !nonnegative(borrowed) || borrowed > BANK_MAX_CENTS * GAME_END_DAY ||
        !nonnegative(principalPaid) || principalPaid > borrowed)
        return false;
    if (loan === undefined)
        return principalPaid === borrowed;
    if (!loan || typeof loan !== "object" || Array.isArray(loan) || !validTerm(loan.term) ||
        !nonnegative(loan.principal) || loan.principal < 100 || loan.principal > BANK_MAX_CENTS || borrowed < loan.principal ||
        !Number.isInteger(loan.firstClosing) || loan.firstClosing < BANK_OPEN_MONTH + 1 || loan.firstClosing > month + 1 ||
        loan.firstClosing + loan.term - 1 > LAST_CLOSING ||
        loan.billed !== Math.min(loan.term, Math.max(0, month - loan.firstClosing + 1)) ||
        !nonnegative(loan.overduePrincipal) || !nonnegative(loan.overdueInterest))
        return false;
    const billedPrincipal = Math.floor(loan.principal * loan.billed / loan.term);
    const maxOverdue = Math.ceil(contractTotal(loan.principal, loan.term) * Math.pow(1 + LATE_RATE, month - loan.firstClosing + 1));
    return loan.overduePrincipal <= billedPrincipal && overdue(loan) <= maxOverdue &&
        (loan.billed > 0 || overdue(loan) === 0) && (loan.billed < loan.term || overdue(loan) > 0) &&
        borrowed - principalPaid === loan.principal - billedPrincipal + loan.overduePrincipal;
}

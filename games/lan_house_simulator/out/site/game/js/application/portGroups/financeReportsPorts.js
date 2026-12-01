import { createStationLedgerPort } from "../stationLedgerPort.js?v=066569730f10";
import { createMonthlyFinancePort } from "../monthlyFinancePort.js?v=066569730f10";
import { createFinancialBalancePort } from "../financialBalancePort.js?v=066569730f10";
import { createFinancialAdminOverviewPort } from "../financialAdminOverviewPort.js?v=066569730f10";
import { createBankPort } from "../bankPort.js?v=066569730f10";
/** Only composes existing ports; all accounting continues to belong to sim/. */
export function createFinanceReportsPorts(getState) {
    return {
        bankPort: createBankPort(getState),
        stationLedgerPort: createStationLedgerPort(getState),
        monthlyFinancePort: createMonthlyFinancePort(getState),
        financialBalancePort: createFinancialBalancePort(getState),
        financialAdminOverviewPort: createFinancialAdminOverviewPort(getState)
    };
}

/** Composition of application contracts. Every port reads the same live campaign getter. */
import { gameYear, INTERNET_ERAS } from "../sim/eraCatalog.js?v=066569730f10";
import { clampPriceToEra } from "../sim/historicalEconomy.js?v=066569730f10";
import { serviceAccessIssues } from "../sim/serviceAccess.js?v=066569730f10";
import { SHOP_CATALOG } from "../sim/shop.js?v=066569730f10";
import { applyResult, pcCount } from "../sim/simulationState.js?v=066569730f10";
import { ANNEX_PC_COST } from "../sim/stationLayout.js?v=066569730f10";
import { WALL_COST } from "../sim/walls.js?v=066569730f10";
import { createAdminPanelRevisionsPort } from "./adminPanelRevisionsPort.js?v=066569730f10";
import { createBasicGamesLicenseStatusPort } from "./basicGamesLicenseStatusPort.js?v=066569730f10";
import { createClassicGamesCatalogPort } from "./classicGamesCatalogPort.js?v=066569730f10";
import { createCommerceNetworkPort } from "./commerceNetworkPort.js?v=066569730f10";
import { createConsolePorts } from "./portGroups/consolePorts.js?v=066569730f10";
import { createFinanceReportsPorts } from "./portGroups/financeReportsPorts.js?v=066569730f10";
import { createPricingPorts } from "./portGroups/pricingPorts.js?v=066569730f10";
import { customerFeedbackSnapshot } from "./customerFeedbackSnapshot.js?v=066569730f10";
import { createEventLogPort } from "./eventLogPort.js?v=066569730f10";
import { createFridayMeetupPort } from "./fridayMeetupPort.js?v=066569730f10";
import { createGameLicensingPort } from "./gameLicensingPort.js?v=066569730f10";
import { createGpuCatalogPort } from "./gpuCatalogPort.js?v=066569730f10";
import { createGpuDownloadMetersPort } from "./gpuDownloadMetersPort.js?v=066569730f10";
import { createGpuGamesCatalogPort } from "./gpuGamesCatalogPort.js?v=066569730f10";
import { createHardwarePanelPort } from "./hardwarePanelPort.js?v=066569730f10";
import { createLayoutEditorPort } from "./layoutEditorPort.js?v=066569730f10";
import { createLcdMonitorsPort } from "./lcdMonitorsPort.js?v=066569730f10";
import { createMerchandisePort } from "./merchandisePort.js?v=066569730f10";
import { createNightTournamentHudPort } from "./nightTournamentHudPort.js?v=066569730f10";
import { createNoticeActionsPort } from "./noticeActionsPort.js?v=066569730f10";
import { createNoticeInboxPort } from "./noticeInboxPort.js?v=066569730f10";
import { createNoticeInboxRevisionPort } from "./noticeInboxRevisionPort.js?v=066569730f10";
import { createNoticeWindowStatusPort } from "./noticeWindowStatusPort.js?v=066569730f10";
import { createPcOperationsPort } from "./pcOperationsPort.js?v=066569730f10";
import { createPlacementActionsPort } from "./placementActionsPort.js?v=066569730f10";
import { computerOperationsSnapshot, liveStatusSnapshot } from "./presentationModels.js?v=066569730f10";
import { createServiceActionsPort } from "./serviceActionsPort.js?v=066569730f10";
import { createShopActionsPort } from "./shopActionsPort.js?v=066569730f10";
import { createShopCatalogOffersPort } from "./shopCatalogOffersPort.js?v=066569730f10";
import { createShopCatalogRevisionPort } from "./shopCatalogRevisionPort.js?v=066569730f10";
import { createShopOverviewPort } from "./shopOverviewPort.js?v=066569730f10";
import { createShopServiceOffersPort } from "./shopServiceOffersPort.js?v=066569730f10";
import { createTopGamesShopPort } from "./topGamesShopPort.js?v=066569730f10";
import { createStaffStatusPort } from "./staffStatusPort.js?v=066569730f10";
import { createStationActionsPort } from "./stationActionsPort.js?v=066569730f10";
import { createStationRevisionPort } from "./stationRevisionPort.js?v=066569730f10";
import { timeWeatherSnapshot } from "./timeWeatherSnapshot.js?v=066569730f10";
import { createWindowsLicensePort } from "./windowsLicensePort.js?v=066569730f10";
export function createGamePorts(getState, cameraForState) {
    const layoutEditorPort = createLayoutEditorPort(getState, cameraForState);
    const placementActions = createPlacementActionsPort(getState);
    const { ps1Actions, ps2Port, ps1AdminPort, ps1ShopDiscPort, ps1ShopPlacementPort, ps1ShopOfferPort } = createConsolePorts(getState);
    const shopServiceOffersPort = createShopServiceOffersPort(getState);
    const topGamesShopPort = createTopGamesShopPort(getState);
    const shopCatalogOffersPort = createShopCatalogOffersPort(getState, () => placementActions.availableAnnex().length);
    const shopOverviewPort = createShopOverviewPort(getState, () => layoutEditorPort.objects().length, () => placementActions.annexSlots().length);
    const gpuDownloadMetersPort = createGpuDownloadMetersPort(getState);
    const windowsLicensePort = createWindowsLicensePort(getState);
    const { bankPort, stationLedgerPort, monthlyFinancePort, financialBalancePort, financialAdminOverviewPort } = createFinanceReportsPorts(getState);
    const stationRevisionPort = createStationRevisionPort(getState);
    const adminPanelRevisionsPort = createAdminPanelRevisionsPort(getState);
    const { promotionStatusPort, pricingInsightsPort, hourlyPriceStatusPort, retailPriceStatusPort, deskPricingPort, pricingPort } = createPricingPorts(getState);
    const staffStatusPort = createStaffStatusPort(getState);
    const commerceNetworkPort = createCommerceNetworkPort(getState);
    const pcOperationsPort = createPcOperationsPort(getState);
    const lcdMonitorsPort = createLcdMonitorsPort(getState);
    const hardwarePanelPort = createHardwarePanelPort(getState);
    const gpuCatalogPort = createGpuCatalogPort(getState);
    const classicGamesCatalogPort = createClassicGamesCatalogPort(getState);
    const gpuGamesCatalogPort = createGpuGamesCatalogPort(getState);
    const basicGamesLicenseStatusPort = createBasicGamesLicenseStatusPort(getState);
    const noticeInboxPort = createNoticeInboxPort(getState);
    const noticeWindowStatusPort = createNoticeWindowStatusPort(getState);
    const noticeInboxRevisionPort = createNoticeInboxRevisionPort(getState);
    const eventLogPort = createEventLogPort(getState);
    const noticeActions = createNoticeActionsPort(getState);
    const merchandisePort = createMerchandisePort(getState);
    const serviceActions = createServiceActionsPort(getState);
    const gameLicensing = createGameLicensingPort(getState);
    const stationActions = createStationActionsPort(getState);
    const shopActions = createShopActionsPort(getState);
    const shopCatalogRevisionPort = createShopCatalogRevisionPort(getState);
    const fridayMeetupPort = createFridayMeetupPort(getState);
    const nightTournamentHudPort = createNightTournamentHudPort(getState);
    return {
        bankPort,
        layoutEditorPort, placementActions, ps2Port, ps1Actions, ps1AdminPort, ps1ShopDiscPort, ps1ShopPlacementPort, ps1ShopOfferPort, shopServiceOffersPort, topGamesShopPort, shopCatalogOffersPort, shopOverviewPort, gpuDownloadMetersPort, windowsLicensePort, stationLedgerPort, stationRevisionPort, adminPanelRevisionsPort, monthlyFinancePort, promotionStatusPort, financialBalancePort, financialAdminOverviewPort, staffStatusPort, pricingInsightsPort, hourlyPriceStatusPort, retailPriceStatusPort, deskPricingPort, commerceNetworkPort, pcOperationsPort, lcdMonitorsPort, hardwarePanelPort, gpuCatalogPort, classicGamesCatalogPort, gpuGamesCatalogPort, basicGamesLicenseStatusPort, noticeInboxPort, noticeWindowStatusPort, noticeInboxRevisionPort, eventLogPort, noticeActions, merchandisePort, pricingPort, serviceActions, gameLicensing, stationActions, shopActions, shopCatalogRevisionPort, fridayMeetupPort, nightTournamentHudPort,
        catalog: SHOP_CATALOG, rules: { wallCost: WALL_COST, annexPcCost: ANNEX_PC_COST },
        status() { const s = getState(); return { year: gameYear(s), pcCount: pcCount(s), ps1Count: s.ps1Stations?.length ?? 0, partitionsCount: (s.interiorWalls?.length ?? 0) + (s.interiorDoors?.length ?? 0) }; },
        recordResult: (result) => applyResult(getState(), result),
        normalizeLegacyPricing: () => clampPriceToEra(getState()),
        timeWeather: () => timeWeatherSnapshot(getState()),
        liveStatus() { const s = getState(); return liveStatusSnapshot(s, INTERNET_ERAS[s.internetTier - 1]?.name ?? "Desconhecida"); },
        computerOperations: () => computerOperationsSnapshot(getState()),
        feedback: () => customerFeedbackSnapshot(getState()),
        accessIssues: () => serviceAccessIssues(getState())
    };
}

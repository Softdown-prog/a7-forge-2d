import { createPromotionStatusPort } from "../promotionStatusPort.js?v=066569730f10";
import { createPricingInsightsPort } from "../pricingInsightsPort.js?v=066569730f10";
import { createHourlyPriceStatusPort } from "../hourlyPriceStatusPort.js?v=066569730f10";
import { createRetailPriceStatusPort } from "../retailPriceStatusPort.js?v=066569730f10";
import { createDeskPricingPort } from "../deskPricingPort.js?v=066569730f10";
import { createPricingPort } from "../pricingPort.js?v=066569730f10";
/** Compose both commands and projections without capturing a particular save. */
export function createPricingPorts(getState) {
    return {
        promotionStatusPort: createPromotionStatusPort(getState),
        pricingInsightsPort: createPricingInsightsPort(getState),
        hourlyPriceStatusPort: createHourlyPriceStatusPort(getState),
        retailPriceStatusPort: createRetailPriceStatusPort(getState),
        deskPricingPort: createDeskPricingPort(getState),
        pricingPort: createPricingPort(getState)
    };
}

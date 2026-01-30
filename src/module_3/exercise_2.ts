type Mode = "dev" | "prod"

export class AppConfig {
    
    static #instance: AppConfig;
    #apiKey: string = "";

    private constructor (private readonly mode: Mode, apiKey?: unknown) {
        if (typeof apiKey === "string") {
            this.#apiKey = apiKey
        }
    }

    public static getInstance(mode: Mode, apiKey?: string): AppConfig {
        if (!AppConfig.#instance) {
            console.log("Creating a new AppConfig instance.");
            AppConfig.#instance = new AppConfig(mode, apiKey);
        } else {
            console.log("AppConfig instance exists.");
        }
        return AppConfig.#instance;
    }

    public getApiKey(): string {
        const len = this.#apiKey.length;
        const chunk = Math.floor(len / 3);
        return this.#apiKey.substring(0, chunk) + "X".repeat(chunk) + this.#apiKey.substring(len - chunk);
    }   
}

const appConfig1 = AppConfig.getInstance("dev", "API-A8B3CC12DE43890AA331")
console.log(`Api Key: ${appConfig1.getApiKey()}`)
const appConfig2 = AppConfig.getInstance("dev")
console.log(`Api Key: ${appConfig2.getApiKey()}`)
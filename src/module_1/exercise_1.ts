// My solution

// const processConfig = (config: unknown): void => {
//     if (config === null || typeof config !== "object") {
//         console.log("config is null");
//         return;
//     }
//     if ("retries" in config && typeof config.retries === "number") {
//         console.log("Valid configuration.");
//     } else {
//         console.error("Wrong configuration.");
//     }
// }

// Teacher's solution

const processConfig = (config: unknown): void => {
    if (config === null || typeof config !== "object" || Array.isArray(config)) {
        console.log("config must be a non-null object.");
        return;
    }

    // Safe casting for compiler
    // We say: "treat this as an object with unknown braces."

    const cfg = config as Record<string, unknown>;

    if (cfg.retries === "number") {
        console.log(`Valid configuration. Retries: ${cfg.retries}`);
    } else {
        console.error("Wrong configuration.");
    }
}

processConfig(null);
processConfig({ retries: "Hola" });
processConfig({ retries: 5 });
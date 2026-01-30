type Action = "CREATE" | "UPDATE" | "DELETE" | "ARCHIVE";

// My solution
//
// const processConfig = (config: Action): void => {
//     switch (config) {
//         case "CREATE":
//             console.log("Creating.");
//             break;
//         case "UPDATE":
//             console.log("Updating.");
//             break;
//         case "DELETE":
//             console.log("Deleting.");
//             break
//         default:
//             console.error("Unable to apply action.");
//             break;
//     }
//     return;
// }

// Teacher's solution

const processConfig = (config: Action): void => {
    switch (config) {
        case "CREATE":
            console.log("Creating.");
            break;
        case "UPDATE":
            console.log("Updating.");
            break;
        case "DELETE":
            console.log("Deleting.");
            break
        default:
            const _exhaustiveCheck: never = config;
            throw new Error(`Unhandled action: ${_exhaustiveCheck}`);
    }
    return;
}

processConfig("CREATE")
processConfig("UPDATE")
processConfig("DELETE")
processConfig("ARCHIVE")
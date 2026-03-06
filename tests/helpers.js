const fs = require("fs");
const path = require("path");

function walkJavaScriptFiles(rootDir) {
    const files = [];

    function walk(currentDir) {
        const entries = fs.readdirSync(currentDir, { withFileTypes: true });
        for (const entry of entries) {
            const fullPath = path.join(currentDir, entry.name);
            if (entry.isDirectory()) {
                walk(fullPath);
                continue;
            }
            if (entry.isFile() && entry.name.endsWith(".js")) {
                files.push(fullPath);
            }
        }
    }

    walk(rootDir);
    files.sort();
    return files;
}

function getUniqueClassEntries(objectWithClasses) {
    const entries = [];
    const seen = new Set();

    for (const [name, value] of Object.entries(objectWithClasses)) {
        if (typeof value !== "function") {
            continue;
        }
        if (seen.has(value)) {
            continue;
        }
        seen.add(value);
        entries.push([name, value]);
    }

    return entries;
}

function normalizeHex(value) {
    return String(value).replace(/\s+/g, "").toUpperCase();
}

function firstDefinitionSample(elementClass) {
    let definition = null;

    if (elementClass && elementClass.def && typeof elementClass.def === "object") {
        definition = elementClass.def;
    } else if (elementClass && typeof elementClass.getDefinition === "function") {
        try {
            definition = elementClass.getDefinition();
        } catch {
            definition = null;
        }
    }

    if (!definition || typeof definition !== "object") {
        return null;
    }

    const keys = Object.keys(definition);
    if (keys.length === 0) {
        return null;
    }

    const firstKey = keys[0];
    const firstValue = definition[firstKey];
    const hasOnlyNumericKeys = keys.every(key => /^\d+$/.test(key));

    if (hasOnlyNumericKeys && typeof firstValue === "string") {
        return firstValue;
    }

    return firstKey;
}

function extractType5PayloadBits(encodedBits) {
    const shortLengthBits = encodedBits.slice(5, 11);
    if (shortLengthBits === "000000") {
        const extensionBits = encodedBits.slice(11, 18);
        const payloadLength = (parseInt(extensionBits || "0", 2) + 8) * 8;
        return encodedBits.slice(18, 18 + payloadLength);
    }

    const payloadLength = parseInt(shortLengthBits || "0", 2);
    return encodedBits.slice(11, 11 + payloadLength);
}

module.exports = {
    walkJavaScriptFiles,
    getUniqueClassEntries,
    normalizeHex,
    firstDefinitionSample,
    extractType5PayloadBits,
};

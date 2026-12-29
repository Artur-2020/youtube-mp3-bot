"use strict";
/**
 * Change string constants with {} with variable value like Hello {name} = hello Arthur
 * @param string
 * @param values
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = default_1;
function default_1(string, values = {}) {
    let replaceValue = '';
    for (const value in values) {
        replaceValue = '{' + value + '}';
        string = string.replaceAll(replaceValue, values[value]);
    }
    return string;
}

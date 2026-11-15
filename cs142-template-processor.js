'use strict';

function Cs142TemplateProcessor(template) {
    this.template = template;
}

Cs142TemplateProcessor.prototype.fillIn = function (dictionary) {
    return this.template.replace(/{{([^{}]+)}}/g, function (match, property) {
        if (Object.prototype.hasOwnProperty.call(dictionary, property)) {
            return dictionary[property];
        }

        return '';
    });
};
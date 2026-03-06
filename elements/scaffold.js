class ElementScaffold {
    constructor(type, length) {
        this.length = length
        this.type = type
    }

    toBinary() {
        if (this.length === 0) return '';
        return this.value.toString(2).padStart(this.length, '0');
    }
}

module.exports = ElementScaffold

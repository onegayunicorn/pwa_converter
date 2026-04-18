// AI Studio Core Logic
window.getBrandReplacementRules = () => {
    const rules = [];
    document.querySelectorAll('.rule-row').forEach(row => {
        const brand = row.querySelector('.brand-name').value;
        const replace = row.querySelector('.replacement-name').value;
        if(brand) rules.push({ brand, replace });
    });
    return rules;
};

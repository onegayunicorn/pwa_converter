// Content Neutralization Engine
window.processContent = async (html, rules) => {
    let processed = html;
    rules.forEach(rule => {
        const regex = new RegExp(rule.brand, 'gi');
        processed = processed.replace(regex, rule.replace);
    });
    return processed;
};

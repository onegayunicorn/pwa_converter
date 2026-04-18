// Template generation logic
window.getGeneratedFiles = async () => {
    const selectedTemplate = document.querySelector('.template-card.active')?.dataset.template || 'base';
    const sourceHtml = document.getElementById('html-input')?.value || '';
    const brandRules = window.getBrandReplacementRules();
    
    // Process content with brand neutralization
    const processedHtml = await window.processContent(sourceHtml, brandRules);
    
    return [
        { path: 'index.html', content: processedHtml },
        { path: 'manifest.json', content: JSON.stringify({ name: "Generated App" }) }
    ];
};

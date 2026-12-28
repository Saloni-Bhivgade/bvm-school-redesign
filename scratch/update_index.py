with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

old_pill = """                <div class="segmented-pill-nav">
                    <button class="seg-pill-btn active" data-tab="tab-nurturing">
                        <i class="bi bi-heart-pulse-fill text-danger"></i> Nurturing Learners
                    </button>
                    <button class="seg-pill-btn" data-tab="tab-methodology">
                        <i class="bi bi-lightbulb-fill text-warning"></i> Methodology
                    </button>
                    <button class="seg-pill-btn" data-tab="tab-beyond">
                        <i class="bi bi-compass-fill text-primary"></i> Beyond Classrooms
                    </button>
                </div>"""

new_pill = """                <div class="segmented-pill-nav" role="tablist" aria-label="Why Choose Us Showcase Tabs">
                    <button type="button" class="seg-pill-btn active" data-tab="tab-nurturing" role="tab" aria-selected="true" aria-controls="tab-nurturing">
                        <i class="bi bi-heart-pulse-fill text-danger"></i> Nurturing Learners
                    </button>
                    <button type="button" class="seg-pill-btn" data-tab="tab-methodology" role="tab" aria-selected="false" aria-controls="tab-methodology">
                        <i class="bi bi-lightbulb-fill text-warning"></i> Methodology
                    </button>
                    <button type="button" class="seg-pill-btn" data-tab="tab-beyond" role="tab" aria-selected="false" aria-controls="tab-beyond">
                        <i class="bi bi-compass-fill text-primary"></i> Beyond Classrooms
                    </button>
                </div>"""

assert old_pill in content, 'old_pill not found'
content = content.replace(old_pill, new_pill, 1)

content = content.replace(
    '<div class="showcase-tab-pane active" id="tab-nurturing">',
    '<div class="showcase-tab-pane active tab-fade-in" id="tab-nurturing" role="tabpanel">',
    1
)
content = content.replace(
    '<div class="showcase-tab-pane d-none" id="tab-methodology">',
    '<div class="showcase-tab-pane d-none" id="tab-methodology" role="tabpanel">',
    1
)
content = content.replace(
    '<div class="showcase-tab-pane d-none" id="tab-beyond">',
    '<div class="showcase-tab-pane d-none" id="tab-beyond" role="tabpanel">',
    1
)
content = content.replace(
    '<script src="assets/js/main.js?v=5.0"></script>',
    '<script src="assets/js/main.js?v=6.0"></script>',
    1
)

with open('index.html', 'w', encoding='utf-8', newline='') as f:
    f.write(content)

print('Updated index.html successfully')

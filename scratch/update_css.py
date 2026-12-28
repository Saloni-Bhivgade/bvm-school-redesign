with open('assets/css/style.css', 'r', encoding='utf-8') as f:
    css = f.read()

# 1. Update .showcase-tab-pane
old_tab_pane = """.showcase-tab-pane {
    opacity: 0;
    transition: opacity 0.35s ease;
}

.showcase-tab-pane.active {
    opacity: 1;
}"""

new_tab_pane = """.showcase-tab-pane {
    display: none;
    opacity: 0;
    transition: opacity 0.35s ease;
}

.showcase-tab-pane.active {
    display: block !important;
    opacity: 1;
}"""

assert old_tab_pane in css, "old_tab_pane not found"
css = css.replace(old_tab_pane, new_tab_pane, 1)

# 2. Update .testimonial-slide-card default width
old_card_css = """.testimonial-slide-card {
    background: #ffffff;
    border-radius: 22px;
    padding: 34px 30px 28px;
    box-shadow: 0 16px 40px -10px rgba(15, 23, 42, 0.08);
    border: 1px solid rgba(14, 165, 233, 0.16);
    position: relative;
    z-index: 3;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease, border-color 0.35s ease;
    flex-shrink: 0;
    box-sizing: border-box;
    min-height: 320px;
}"""

new_card_css = """.testimonial-slide-card {
    background: #ffffff;
    border-radius: 22px;
    padding: 34px 30px 28px;
    box-shadow: 0 16px 40px -10px rgba(15, 23, 42, 0.08);
    border: 1px solid rgba(14, 165, 233, 0.16);
    position: relative;
    z-index: 3;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease, border-color 0.35s ease;
    flex-shrink: 0;
    box-sizing: border-box;
    min-height: 320px;
    width: var(--card-w, 580px);
    max-width: 100%;
}"""

assert old_card_css in css, "old_card_css not found"
css = css.replace(old_card_css, new_card_css, 1)

# 3. Update media query for testimonial card
old_mq = """@media (max-width: 575px) {
    .testimonial-slide-card {
        padding: 26px 20px 22px;
        border-radius: 18px;
        width: 90vw;
    }
    .testimonial-track {
        gap: 16px;
    }
}"""

new_mq = """@media (max-width: 639px) {
    .testimonial-slide-card {
        padding: 26px 20px 22px;
        border-radius: 18px;
        width: var(--card-w, 92vw);
    }
    .testimonial-track {
        gap: 16px;
    }
}"""

assert old_mq in css, "old_mq not found"
css = css.replace(old_mq, new_mq, 1)

with open('assets/css/style.css', 'w', encoding='utf-8', newline='') as f:
    f.write(css)

print('Updated style.css successfully')

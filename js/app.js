(() => {
    const pricing = { 1: 10.0, 2: 18.0, 3: 24.0 };

    const radios = Array.from(document.querySelectorAll('input[name="units"]'));
    const totalEl = document.getElementById('totalPrice');
    const addToCartBtn = document.querySelector('button.add-to-cart');

    const staticTwoOptions = document.querySelector('.two-options');
    const templateNode = staticTwoOptions ? staticTwoOptions.cloneNode(true) : null;
    if (staticTwoOptions) staticTwoOptions.style.display = 'none';

    let selectedColor = null;

    function syncColorTo(value) {
        if (!value) return;
        document.querySelectorAll('.colour-select').forEach(sel => {
            const opt = Array.from(sel.options).find(o => (o.value || o.text) === value || o.text === value);
            if (opt && !opt.disabled) sel.value = opt.value || opt.text;
        });
    }

    function attachColorListeners(container) {
        container.querySelectorAll('.colour-select').forEach(sel => {
            sel.addEventListener('change', e => {
                selectedColor = e.target.value;
                syncColorTo(selectedColor);
            });
        });
    }

    function removeInjectedOptions() {
        document.querySelectorAll('.options-container.dynamic-options').forEach(el => el.remove());
    }

    function renderOptionsUnderLabel(labelEl) {
        removeInjectedOptions();
        if (!labelEl || !templateNode) return;

        const cloned = templateNode.cloneNode(true);

        cloned.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
        cloned.querySelectorAll('option[selected]').forEach(opt => opt.removeAttribute('selected'));

        cloned.classList.add('dynamic-options');
        cloned.classList.remove('two-options');
        cloned.style.display = 'block';

        cloned.style.gridColumn = '1 / -1';
        cloned.style.width = '100%';
        cloned.style.boxSizing = 'border-box';
        labelEl.insertAdjacentElement('beforeend', cloned);

        attachColorListeners(cloned);
        if (selectedColor) syncColorTo(selectedColor);
    }

    function updateSelection() {
        document.querySelectorAll('.plan').forEach(pl => pl.classList.remove('popular-label'));

        radios.forEach(radio => {
            const label = document.querySelector(`label[for="${radio.id}"]`);
            if (!label) return;
            if (radio.checked) {
                label.setAttribute('aria-checked', 'true');
                label.classList.add('popular-label');
                renderOptionsUnderLabel(label);
            } else {
                label.setAttribute('aria-checked', 'false');
            }
        });

        const selected = document.querySelector('input[name="units"]:checked');
        if (selected) totalEl.textContent = `Total : $${pricing[selected.value].toFixed(2)} USD`;
    }

    document.querySelectorAll('.plan').forEach(label => {
        label.addEventListener('keydown', e => {
            if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                const input = document.getElementById(label.getAttribute('for'));
                if (input) {
                    input.checked = true;
                    updateSelection();
                }
            }
        });

        label.addEventListener('click', e => {
            if (e.target && e.target.tagName === 'SELECT') return;
            const input = document.getElementById(label.getAttribute('for'));
            if (input) {
                input.checked = true;
                updateSelection();
            }
        });
    });

    radios.forEach(r => r.addEventListener('change', updateSelection));

    if (staticTwoOptions) {
        staticTwoOptions.querySelectorAll('.colour-select').forEach(sel => {
            sel.addEventListener('change', e => {
                selectedColor = e.target.value;
            });
        });
    }

    updateSelection();

    addToCartBtn.addEventListener('click', () => {
        const selectedUnit = document.querySelector('input[name="units"]:checked').value;
        alert(`You added ${selectedUnit} unit(s) to the cart.`);
    });
})();

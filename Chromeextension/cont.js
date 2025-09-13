console.log("EmailWriterExtension");

function createButton(){
    const button = document.createElement('div');
    button.className = 'T-I J-J5-Ji aoO v7 T-I-atl L3';
    button.style.marginRight = "8px"; // fixed typo: styke -> style
    button.innerHTML= "AI Reply";
    button.setAttribute('role','button');
    button.setAttribute('data-tooltip','Generate AI Reply');
    return button;
}

function getEmailContent(){
    const selectors = ['.h7','.a3s.ail','.gmail_quote','[role="presentation"]'];
    for (const sel of selectors){
        const content = document.querySelector(sel);
        if (content){
            return content.innerText.trim();
        }
    }
    return null; // moved outside loop
}

function createToolbar(){
    const selectors = ['.btC','.aDh','[role="toolbar"]','.gU.Up'];
    for (const sel of selectors){
        const toolbar = document.querySelector(sel);
        if (toolbar){
            return toolbar;
        }
    }
    return null; // moved outside loop
}

function injectButton(){
    const existingbutton = document.querySelector('.ai-reply-button'); // use class selector
    if (existingbutton) existingbutton.remove();

    const toolbar = createToolbar();
    if (!toolbar){ // fixed logic: if no toolbar, bail out
        console.log('toolbar not found');
        return;
    }

    const button = createButton();
    button.classList.add('ai-reply-button');

    button.addEventListener('click', async () => {
        try {
            button.innerHTML = 'Generating...';
            button.disabled = true;

            const emailContent = getEmailContent();
            const response = await fetch('http://localhost:8080/api/email/generate', {
                method: 'POST',
                headers: {
                    "Content-Type": 'application/json'
                },
                body: JSON.stringify({
                    emailContent: emailContent,
                    tone: "professional"
                })
            });

            if (!response.ok){
                throw new Error('API Request Failed');
            }

            const generatedReply = await response.text();
            const composeBox = document.querySelector('[role="textbox"][g_editable="true"]');

            if (composeBox){
                composeBox.focus();
                document.execCommand('insertText', false, generatedReply);
            } else {
                console.error("Compose box not found");
            }
        } catch (error){
            console.error("fail to gen reply", error);
        } finally {
            button.innerHTML = 'AI Reply'; // restore original label
            button.disabled = false;
        }
    });

    toolbar.insertBefore(button, toolbar.firstChild);
}

const observer = new MutationObserver((m) => {
    for (const mut of m){
        const addedNodes = Array.from(mut.addedNodes || []);
        const hascomp_els = addedNodes.some(node => {
            if (!(node instanceof Element)) return false;
            try {
                const matches = typeof node.matches === 'function' && node.matches('.aDh,.btC,[role="dialog"]');
                const contains = typeof node.querySelector === 'function' && node.querySelector('.aDh,.btC,[role="dialog"]');
                return matches || !!contains;
            } catch (err) {
                console.warn('Error checking mutation node:', node, err);
                return false;
            }
        });
        if (hascomp_els) {
            console.log("Compose Window Detected");
            setTimeout(injectButton, 500);
        }
    }
});

if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
} else {
    // fallback: wait for DOM
    document.addEventListener('DOMContentLoaded', () => {
        observer.observe(document.body, { childList: true, subtree: true });
    });
}

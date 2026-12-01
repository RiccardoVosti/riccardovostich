document.addEventListener("DOMContentLoaded", () => {
    // 1. ANIMAZIONI DI ENTRATA (INTERSECTION OBSERVER)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(section => {
        observer.observe(section);
    });

    // 2. FETCH DATASET JSON E CREAZIONE CARDS
    const archiveContainer = document.getElementById('archive-container');

    // Dati di fallback (nel caso in cui il JSON non venga caricato per blocchi CORS in locale)
    const fallbackData = [
        { 
            "id": "01", 
            "title": "Mondo Mutato", 
            "category": "Visual Essay & Editorial", 
            "description": "Saggio visivo che esplora il parallelismo tra disastri ambientali e traguardi tecnologici, accostando le immagini dei roghi in Australia ai lanci della SpaceX Starship.",
            "tools": ["Typography", "Grid System", "APA Styling"] 
        },
        { 
            "id": "02", 
            "title": "AquaGraft Innovations: OxyPatch™", 
            "category": "Product Concept", 
            "description": "Sviluppo concettuale, manuali operativi e rendering 3D isometrici per membrane respiratorie e dispositivi fittizi.",
            "tools": ["3D Mockup", "Storytelling"] 
        },
        { 
            "id": "03", 
            "title": "SAMBAFEST Lugano", 
            "category": "Video Production", 
            "description": "Copertura foto/video e post-produzione per i media social di due giornate di festival sul territorio ticinese.",
            "tools": ["Sony FX3", "Premiere Pro"] 
        },
        { 
            "id": "04", 
            "title": "Macro Archives", 
            "category": "Interactive Web", 
            "description": "Design dell'interfaccia frontend e sviluppo di script Python per il tiling di pattern e la manipolazione a griglia di immagini.",
            "tools": ["Python", "JavaScript"] 
        }
    ];

    function renderProjects(projects) {
        projects.forEach(project => {
            const card = document.createElement('div');
            card.classList.add('project-card');
            
            // Popola il contenuto della card
            card.innerHTML = `
                <div class="card-header">
                    <span>${project.id}</span>
                    <span>${project.category}</span>
                </div>
                <h3>${project.title}</h3>
                <p>${project.description || 'Descrizione non disponibile.'}</p>
                <div class="card-tools">${project.tools.join(' • ')}</div>
            `;
            
            archiveContainer.appendChild(card);
        });
    }

    // Effettua la richiesta per leggere projects.json
    fetch('projects.json')
        .then(response => {
            if (!response.ok) throw new Error("File JSON non trovato o bloccato da policy locali.");
            return response.json();
        })
        .then(data => renderProjects(data))
        .catch(err => {
            console.warn(err, 'Caricamento dati di fallback temporanei...');
            renderProjects(fallbackData);
        });
});
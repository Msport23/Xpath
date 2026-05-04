document.addEventListener('DOMContentLoaded', () => {
    // --- Data Examples ---
    const xmlExamples = {
        patrimonio: `<?xml version="1.0" encoding="UTF-8"?>
<patrimonioCanario>
  <monumento tipo="histórico">
    <nombre>La Torre del Conde</nombre>
    <ubicacion>
      <isla>La Gomera</isla>
      <municipio>San Sebastián de La Gomera</municipio>
    </ubicacion>
    <descripcion>
      Construida en el siglo XV, es la fortaleza más antigua de Canarias y un símbolo de la defensa durante la época de la conquista.
    </descripcion>
    <anioConstruccion>1450</anioConstruccion>
  </monumento>
  <monumento tipo="natural">
    <nombre>Parque Nacional del Teide</nombre>
    <ubicacion>
      <isla>Tenerife</isla>
      <municipio>La Orotava</municipio>
    </ubicacion>
    <descripcion>
      Declarado Patrimonio de la Humanidad por la UNESCO en 2007, alberga el volcán Teide, el pico más alto de España con 3,718 metros.
    </descripcion>
    <anioDeclaracion>1954</anioDeclaracion>
  </monumento> 
  <monumento tipo="cultural">
    <nombre>La Casa de Colón</nombre>
    <ubicacion>
      <isla>Gran Canaria</isla>
      <municipio>Las Palmas de Gran Canaria</municipio>
    </ubicacion>
    <descripcion>
      Museo dedicado a la historia de los viajes de Cristóbal Colón y su relación con las Islas Canarias.
    </descripcion>
    <anioFundacion>1951</anioFundacion>
  </monumento>
  <monumento tipo="arqueológico">
    <nombre>Cueva Pintada</nombre>
    <ubicacion>
      <isla>Gran Canaria</isla>
      <municipio>Gáldar</municipio>
    </ubicacion>
    <descripcion>
      Yacimiento arqueológico prehispánico que muestra pinturas geométricas creadas por los antiguos habitantes de Gran Canaria.
    </descripcion>
    <anioDescubrimiento>1873</anioDescubrimiento>
  </monumento>
</patrimonioCanario>`,

        lexico: `<?xml version="1.0" encoding="UTF-8"?>
<lexico>
  <palabra>
    <termino>Guagua</termino>
    <significado>Autobús</significado>
    <categoria>Transporte</categoria>
    <uso_regional>Islas Canarias</uso_regional>
    <frecuencia>Alta</frecuencia>
  </palabra>
  <palabra>
    <termino>Chola</termino>
    <significado>Sandalia</significado>
    <categoria>Indumentaria</categoria>
    <uso_regional>Islas Canarias</uso_regional>
    <frecuencia>Media</frecuencia>
  </palabra>
  <palabra>
    <termino>Pella</termino>
    <significado>Masa o bloque</significado>
    <categoria>Gastronomía</categoria>
    <uso_regional>Islas Canarias</uso_regional>
    <frecuencia>Baja</frecuencia>
  </palabra>
  <palabra>
    <termino>Godo</termino>
    <significado>Persona de la península ibérica</significado>
    <categoria>Cultura</categoria>
    <uso_regional>Islas Canarias</uso_regional>
    <frecuencia>Alta</frecuencia>
  </palabra>
  <palabra>
    <termino>Jarea</termino>
    <significado>Pescado seco</significado>
    <categoria>Gastronomía</categoria>
    <uso_regional>Islas Canarias</uso_regional>
    <frecuencia>Media</frecuencia>
  </palabra>
</lexico>`,

        bookstore: `<?xml version="1.0" encoding="UTF-8"?>
<bookstore>
  <book category="children">
    <title lang="en">Harry Potter</title>
    <author>J K. Rowling</author>
    <year>2005</year>
    <price>29.99</price>
  </book>
  <book category="web">
    <title lang="en">Learning XML</title>
    <author>Erik T. Ray</author>
    <year>2003</year>
    <price>39.95</price>
  </book>
  <book category="programming">
    <title lang="en">Clean Code</title>
    <author>Robert C. Martin</author>
    <year>2008</year>
    <price>45.00</price>
  </book>
  <book category="programming">
    <title lang="es">El Lenguaje de Programación C</title>
    <author>Brian W. Kernighan</author>
    <author>Dennis M. Ritchie</author>
    <year>1988</year>
    <price>35.50</price>
  </book>
</bookstore>`,
        
        catalog: `<?xml version="1.0" encoding="UTF-8"?>
<catalog>
  <cd>
    <title>Empire Burlesque</title>
    <artist>Bob Dylan</artist>
    <country>USA</country>
    <company>Columbia</company>
    <price>10.90</price>
    <year>1985</year>
  </cd>
  <cd>
    <title>Hide your heart</title>
    <artist>Bonnie Tyler</artist>
    <country>UK</country>
    <company>CBS Records</company>
    <price>9.90</price>
    <year>1988</year>
  </cd>
  <cd>
    <title>Greatest Hits</title>
    <artist>Dolly Parton</artist>
    <country>USA</country>
    <company>RCA</company>
    <price>9.90</price>
    <year>1982</year>
  </cd>
  <cd>
    <title>Still got the blues</title>
    <artist>Gary Moore</artist>
    <country>UK</country>
    <company>Virgin records</company>
    <price>10.20</price>
    <year>1990</year>
  </cd>
</catalog>`,

        breakfast: `<?xml version="1.0" encoding="UTF-8"?>
<breakfast_menu>
  <food>
    <name>Belgian Waffles</name>
    <price>$5.95</price>
    <description>Two of our famous Belgian Waffles with plenty of real maple syrup</description>
    <calories>650</calories>
  </food>
  <food>
    <name>Strawberry Belgian Waffles</name>
    <price>$7.95</price>
    <description>Light Belgian waffles covered with strawberries and whipped cream</description>
    <calories>900</calories>
  </food>
  <food>
    <name>French Toast</name>
    <price>$4.50</price>
    <description>Thick slices made from our homemade sourdough bread</description>
    <calories>600</calories>
  </food>
</breakfast_menu>`
    };

    const queriesForExamples = {
        patrimonio: [
            { query: "//monumento", label: "Monumentos" },
            { query: "//@tipo", label: "Tipos" },
            { query: "//isla", label: "Islas" },
            { query: "count(//monumento)", label: "Total" }
        ],
        lexico: [
            { query: "//termino", label: "Términos" },
            { query: "//palabra[frecuencia='Alta']", label: "Frecuencia Alta" },
            { query: "//categoria", label: "Categorías" },
            { query: "count(//palabra)", label: "Total Palabras" }
        ],
        bookstore: [
            { query: "//book/title", label: "Títulos" },
            { query: "//@category", label: "Categorías" },
            { query: "//book[price>35]", label: "Precio > 35" },
            { query: "count(//book)", label: "Contar Libros" }
        ],
        catalog: [
            { query: "//cd/title", label: "Títulos CD" },
            { query: "//cd[price<10]/artist", label: "Artistas (< 10)" },
            { query: "//cd[year=1985]", label: "CDs de 1985" },
            { query: "sum(//cd/price)", label: "Suma de Precios" }
        ],
        breakfast: [
            { query: "//food/name", label: "Comidas" },
            { query: "//food[calories<700]/name", label: "Bajas calorías" },
            { query: "//description", label: "Descripciones" },
            { query: "//food[1]", label: "Primer Menú" }
        ]
    };

    const exercisesForExamples = {
        patrimonio: [
            { question: "1. Seleccionar todos los monumentos", solution: "//monumento" },
            { question: "2. Seleccionar los nombres de todos los monumentos", solution: "//monumento/nombre" },
            { question: "3. Seleccionar todos los tipos de monumentos", solution: "//@tipo" },
            { question: "4. Seleccionar los municipios donde se encuentran los monumentos", solution: "//municipio" },
            { question: "5. Seleccionar las descripciones de los monumentos", solution: "//descripcion" },
            { question: "6. Seleccionar los monumentos del género 'fantasy' (esperado: sin resultados)", solution: "//monumento[@genero='fantasy']" },
            { question: "7. Seleccionar los nombres de los monumentos de tipo histórico", solution: "//monumento[@tipo='histórico']/nombre" },
            { question: "8. Seleccionar los nombres y los municipios de los monumentos culturales", solution: "//monumento[@tipo='cultural']/nombre | //monumento[@tipo='cultural']/ubicacion/municipio" },
            { question: "9. Contar cuántos monumentos hay en total", solution: "count(//monumento)" },
            { question: "10. Seleccionar los nombres de los monumentos que tienen un anioConstruccion", solution: "//monumento[anioConstruccion]/nombre" },
            { question: "11. Seleccionar los monumentos cuyo anioDeclaracion es mayor que 1950", solution: "//monumento[anioDeclaracion>1950]" },
            { question: "12. Seleccionar los nombres de los monumentos cuya descripción contiene la palabra 'Canarias'", solution: "//monumento[contains(descripcion, 'Canarias')]/nombre" },
            { question: "13. Seleccionar los municipios de los monumentos ubicados en Gran Canaria", solution: "//monumento[ubicacion/isla='Gran Canaria']/ubicacion/municipio" },
            { question: "14. Seleccionar los nombres de los monumentos construidos antes del año 1500", solution: "//monumento[anioConstruccion<1500]/nombre" },
            { question: "15. Seleccionar los nombres y años de todos los monumentos", solution: "//monumento/nombre | //monumento/*[starts-with(name(), 'anio')]" },
            { question: "16. Seleccionar el nombre del monumento más antiguo basado en anioConstruccion (Pista: el valor es 1450)", solution: "//monumento[anioConstruccion='1450']/nombre" },
            { question: "17. Seleccionar los nombres de los monumentos en orden alfabético (Sólo selecciona los nombres)", solution: "//monumento/nombre" },
            { question: "18. Seleccionar los monumentos ubicados en islas que contengan la palabra 'Gran'", solution: "//monumento[contains(ubicacion/isla, 'Gran')]" },
            { question: "19. Calcular el promedio de los años de todos los monumentos con fecha definida", solution: "sum(//*[starts-with(name(), 'anio')]) div count(//*[starts-with(name(), 'anio')])" },
            { question: "20. Seleccionar los monumentos que tienen más de una palabra en su nombre", solution: "//monumento[contains(nombre, ' ')]" }
        ],
        lexico: [
            { question: "1. Selecciona todas las palabras del léxico.", solution: "//palabra" },
            { question: "2. Extrae los términos de todas las palabras.", solution: "//termino" },
            { question: "3. Obtén el significado de la palabra 'Guagua'.", solution: "//palabra[termino='Guagua']/significado" },
            { question: "4. Selecciona todas las palabras cuya frecuencia sea 'Alta'.", solution: "//palabra[frecuencia='Alta']" },
            { question: "5. Encuentra las palabras que pertenecen a la categoría 'Gastronomía'.", solution: "//palabra[categoria='Gastronomía']" },
            { question: "6. Encuentra los términos que tienen una frecuencia 'Media'.", solution: "//palabra[frecuencia='Media']/termino" },
            { question: "7. Selecciona las categorías de las palabras que tienen como significado 'Autobús'.", solution: "//palabra[significado='Autobús']/categoria" },
            { question: "8. Obtén los términos que pertenecen a 'Gastronomía' y cuya frecuencia es 'Media'.", solution: "//palabra[categoria='Gastronomía' and frecuencia='Media']/termino" },
            { question: "9. Extrae los significados de las palabras con uso regional en 'Islas Canarias'.", solution: "//palabra[uso_regional='Islas Canarias']/significado" },
            { question: "10. Selecciona las palabras que no tienen una frecuencia 'Alta'.", solution: "//palabra[frecuencia!='Alta']" },
            { question: "11. Encuentra los términos de las palabras que tienen más de un elemento hijo.", solution: "//palabra[count(*)>1]/termino" },
            { question: "12. Extrae las palabras cuya longitud del término es mayor a 4 caracteres.", solution: "//palabra[string-length(termino)>4]" },
            { question: "13. Encuentra los significados que contienen la letra 'a'.", solution: "//significado[contains(., 'a')]" },
            { question: "14. Selecciona las palabras donde el término comienza con 'G'.", solution: "//palabra[starts-with(termino, 'G')]" },
            { question: "15. Selecciona las categorías de las palabras que no tienen como significado 'Autobús'.", solution: "//palabra[significado!='Autobús']/categoria" },
            { question: "16. Encuentra las palabras cuya categoría es 'Transporte' o 'Indumentaria'.", solution: "//palabra[categoria='Transporte' or categoria='Indumentaria']" },
            { question: "17. Selecciona los términos que contienen más de una 'a' (minúsculas).", solution: "//termino[contains(substring-after(., 'a'), 'a')]" },
            { question: "18. Filtra las palabras cuyo significado tenga más de 10 caracteres.", solution: "//palabra[string-length(significado)>10]" },
            { question: "19. Selecciona las palabras donde la frecuencia es 'Media' y cuyo término termina en 'a'.", solution: "//palabra[frecuencia='Media' and substring(termino, string-length(termino))='a']" },
            { question: "20. Cuenta cuántas palabras tienen frecuencia 'Alta'.", solution: "count(//palabra[frecuencia='Alta'])" }
        ],
        bookstore: [
            { question: "Nivel 1: Selecciona todos los títulos de los libros.", solution: "//book/title" },
            { question: "Nivel 2: Selecciona el primer libro de la librería.", solution: "//book[1]" },
            { question: "Nivel 3: Selecciona todos los libros cuyo precio sea mayor a 35.", solution: "//book[price>35]" },
            { question: "Nivel 4: Selecciona el atributo 'category' de todos los libros.", solution: "//@category" },
            { question: "Nivel 5: Selecciona el título del libro escrito por 'J K. Rowling'.", solution: "//book[author='J K. Rowling']/title" },
            { question: "Nivel 6: Selecciona el año de publicación del último libro.", solution: "//book[last()]/year" },
            { question: "Nivel 7: Cuenta cuántos libros hay en total.", solution: "count(//book)" }
        ],
        catalog: [
            { question: "Nivel 1: Selecciona todas las compañías (company) de los CDs.", solution: "//cd/company" },
            { question: "Nivel 2: Selecciona todos los CDs cuyo precio sea menor de 10.", solution: "//cd[price<10]" },
            { question: "Nivel 3: Selecciona el artista del CD 'Empire Burlesque'.", solution: "//cd[title='Empire Burlesque']/artist" },
            { question: "Nivel 4: Suma los precios de todos los CDs.", solution: "sum(//cd/price)" },
            { question: "Nivel 5: Selecciona el país del CD publicado en 1990.", solution: "//cd[year=1990]/country" }
        ],
        breakfast: [
            { question: "Nivel 1: Selecciona los nombres de todas las comidas.", solution: "//food/name" },
            { question: "Nivel 2: Selecciona la comida que tiene más de 800 calorías.", solution: "//food[calories>800]" },
            { question: "Nivel 3: Selecciona el precio del 'French Toast'.", solution: "//food[name='French Toast']/price" },
            { question: "Nivel 4: Selecciona la descripción de la segunda comida.", solution: "//food[2]/description" },
            { question: "Nivel 5: Selecciona las calorías de todas las comidas que cuestan menos de $6.00 (pista: el precio contiene $).", solution: "//food[price<'$6.00']/calories" }
        ]
    };

    // --- DOM Elements ---
    const xmlInput = document.getElementById('xml-input');
    const xpathInput = document.getElementById('xpath-input');
    const evaluateBtn = document.getElementById('evaluate-btn');
    const resultOutput = document.getElementById('result-output');
    const resultCount = document.getElementById('result-count');
    const themeToggle = document.getElementById('theme-toggle');
    const xmlSelect = document.getElementById('xml-examples');
    const examplesList = document.querySelector('.examples-list');
    
    // Exercise Elements
    const exerciseSelect = document.getElementById('exercise-select');
    const exerciseDetails = document.getElementById('exercise-details');
    const exerciseText = document.getElementById('exercise-text');
    const showSolutionBtn = document.getElementById('show-solution-btn');
    const exerciseSolution = document.getElementById('exercise-solution');
    const exerciseStatus = document.getElementById('exercise-status');
    const nextBtn = document.getElementById('next-exercise-btn');

    // --- Initialization ---
    xmlInput.value = xmlExamples.patrimonio;

    // Theme logic

    const toggleIcon = () => {
        const isDark = document.body.getAttribute('data-theme') === 'dark';
        if (isDark) {
            themeToggle.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
        } else {
            themeToggle.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-moon"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
        }
    };

    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.body.setAttribute('data-theme', 'dark');
    }
    toggleIcon();

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.body.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            document.body.removeAttribute('data-theme');
        } else {
            document.body.setAttribute('data-theme', 'dark');
        }
        toggleIcon();
    });

    // Update Examples Buttons
    const renderExamples = (key) => {
        const queries = queriesForExamples[key];
        let html = '<span class="examples-label">Ejemplos:</span>';
        queries.forEach(q => {
            html += `<button class="example-btn" data-xpath="${q.query}">${q.label}</button>`;
        });
        examplesList.innerHTML = html;

        document.querySelectorAll('.example-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                xpathInput.value = btn.getAttribute('data-xpath');
                evaluateXPath();
            });
        });
    };

    xmlSelect.addEventListener('change', (e) => {
        const key = e.target.value;
        xmlInput.value = xmlExamples[key];
        renderExamples(key);
        renderExercises(key);
        resultOutput.innerHTML = "Ingresa una consulta XPath para ver los resultados aquí.";
        resultCount.textContent = "0 nodos";
        resultCount.className = "badge";
        xpathInput.value = "";
    });

    // Exercises Logic
    const renderExercises = (key) => {
        const exercises = exercisesForExamples[key];
        exerciseSelect.innerHTML = '<option value="">-- Modo Libre: Escribe tu propia consulta --</option>';
        
        if (exercises) {
            exercises.forEach((ex, index) => {
                const option = document.createElement('option');
                option.value = index;
                option.textContent = `Ejercicio ${index + 1}: ${ex.question}`;
                exerciseSelect.appendChild(option);
            });
        }
        
        // Reset state
        exerciseSelect.value = "";
        exerciseDetails.classList.add('hidden');
        exerciseSolution.classList.add('hidden');
        exerciseStatus.classList.add('hidden');
        nextBtn.classList.add('hidden');
    };

    exerciseSelect.addEventListener('change', (e) => {
        const selectedIndex = e.target.value;
        const currentKey = xmlSelect.value;
        
        exerciseStatus.classList.add('hidden');
        nextBtn.classList.add('hidden');
        
        if (selectedIndex === "") {
            exerciseDetails.classList.add('hidden');
            xpathInput.value = "";
            xpathInput.focus();
        } else {
            const exercise = exercisesForExamples[currentKey][selectedIndex];
            exerciseText.textContent = exercise.question;
            exerciseSolution.textContent = exercise.solution;
            exerciseSolution.classList.add('hidden');
            exerciseDetails.classList.remove('hidden');
            showSolutionBtn.textContent = "Ver posible solución";
            xpathInput.value = "";
            xpathInput.focus();
        }
    });

    nextBtn.addEventListener('click', () => {
        const currentIndex = parseInt(exerciseSelect.value);
        exerciseSelect.value = currentIndex + 1;
        exerciseSelect.dispatchEvent(new Event('change'));
    });

    showSolutionBtn.addEventListener('click', () => {
        if (exerciseSolution.classList.contains('hidden')) {
            exerciseSolution.classList.remove('hidden');
            showSolutionBtn.textContent = "Ocultar solución";
        } else {
            exerciseSolution.classList.add('hidden');
            showSolutionBtn.textContent = "Ver posible solución";
        }
    });

    // Initial render
    renderExamples('patrimonio');
    renderExercises('patrimonio');

    // --- XPath Evaluation Logic ---
    
    const formatNode = (node, indent = 0) => {
        const space = '  '.repeat(indent);
        if (node.nodeType === Node.TEXT_NODE) {
            return node.textContent.trim() ? space + `<span class="xml-text">${escapeHtml(node.textContent.trim())}</span>` + '\n' : '';
        }
        
        if (node.nodeType === Node.ATTRIBUTE_NODE) {
            return `<span class="xml-attr">${node.name}</span>="<span class="xml-val">${escapeHtml(node.value)}</span>"`;
        }

        if (node.nodeType === Node.ELEMENT_NODE) {
            let attrs = '';
            for (let attr of node.attributes) {
                attrs += ' ' + formatNode(attr);
            }
            
            let html = space + `&lt;<span class="xml-tag">${node.nodeName}</span>${attrs}&gt;`;
            
            if (node.childNodes.length === 0) {
                html += `&lt;/<span class="xml-tag">${node.nodeName}</span>&gt;\n`;
            } else if (node.childNodes.length === 1 && node.childNodes[0].nodeType === Node.TEXT_NODE) {
                html += `<span class="xml-text">${escapeHtml(node.textContent)}</span>&lt;/<span class="xml-tag">${node.nodeName}</span>&gt;\n`;
            } else {
                html += '\n';
                for (let child of node.childNodes) {
                    html += formatNode(child, indent + 1);
                }
                html += space + `&lt;/<span class="xml-tag">${node.nodeName}</span>&gt;\n`;
            }
            return html;
        }
        
        return '';
    };

    const escapeHtml = (unsafe) => {
        return unsafe
             .replace(/&/g, "&amp;")
             .replace(/</g, "&lt;")
             .replace(/>/g, "&gt;")
             .replace(/"/g, "&quot;")
             .replace(/'/g, "&#039;");
    };

    const evaluateXPath = () => {
        const xmlString = xmlInput.value;
        const xpathQuery = xpathInput.value.trim();

        if (!xpathQuery) {
            resultOutput.innerHTML = '<span class="error-text">Por favor, ingresa una consulta XPath.</span>';
            resultCount.textContent = "Error";
            resultCount.className = "badge error";
            return;
        }

        try {
            // Parse XML
            const parser = new DOMParser();
            const xmlDoc = parser.parseFromString(xmlString, "application/xml");
            
            // Check for parse errors
            const parseError = xmlDoc.getElementsByTagName("parsererror");
            if (parseError.length > 0) {
                throw new Error("El documento XML no es válido.");
            }

            // Evaluate XPath
            const result = xmlDoc.evaluate(xpathQuery, xmlDoc, null, XPathResult.ANY_TYPE, null);
            
            let outputHtml = '';
            let count = 0;
            let userNodes = [];

            // Handle different result types
            switch (result.resultType) {
                case XPathResult.NUMBER_TYPE:
                    outputHtml = `<span class="xml-text">${result.numberValue}</span>`;
                    count = 1;
                    break;
                case XPathResult.STRING_TYPE:
                    outputHtml = `<span class="xml-text">${escapeHtml(result.stringValue)}</span>`;
                    count = 1;
                    break;
                case XPathResult.BOOLEAN_TYPE:
                    outputHtml = `<span class="xml-text">${result.booleanValue}</span>`;
                    count = 1;
                    break;
                case XPathResult.UNORDERED_NODE_ITERATOR_TYPE:
                case XPathResult.ORDERED_NODE_ITERATOR_TYPE:
                    let node = result.iterateNext();
                    while (node) {
                        count++;
                        userNodes.push(node);
                        if (node.nodeType === Node.ATTRIBUTE_NODE) {
                             outputHtml += `${node.name}="${node.value}"\n`;
                        } else if (node.nodeType === Node.TEXT_NODE) {
                             outputHtml += `${node.nodeValue}\n`;
                        } else {
                             outputHtml += formatNode(node) + '\n';
                        }
                        node = result.iterateNext();
                    }
                    if (count === 0) {
                        outputHtml = '<span class="text-muted">No se encontraron resultados para esta consulta.</span>';
                    }
                    break;
            }

            resultOutput.innerHTML = outputHtml;
            resultCount.textContent = count === 1 ? `1 resultado` : `${count} resultados`;
            resultCount.className = "badge success";
            
            // --- Validation Logic ---
            const currentExerciseIndex = exerciseSelect.value;
            if (currentExerciseIndex !== "") {
                const currentKey = xmlSelect.value;
                const exercise = exercisesForExamples[currentKey][currentExerciseIndex];
                
                try {
                    const expectedResult = xmlDoc.evaluate(exercise.solution, xmlDoc, null, XPathResult.ANY_TYPE, null);
                    let isCorrect = false;

                    if (result.resultType === XPathResult.NUMBER_TYPE && expectedResult.resultType === XPathResult.NUMBER_TYPE) {
                        isCorrect = result.numberValue === expectedResult.numberValue;
                    } else if (result.resultType === XPathResult.STRING_TYPE && expectedResult.resultType === XPathResult.STRING_TYPE) {
                        isCorrect = result.stringValue === expectedResult.stringValue;
                    } else if (result.resultType === XPathResult.BOOLEAN_TYPE && expectedResult.resultType === XPathResult.BOOLEAN_TYPE) {
                        isCorrect = result.booleanValue === expectedResult.booleanValue;
                    } else if (result.resultType === expectedResult.resultType && 
                              (result.resultType === XPathResult.UNORDERED_NODE_ITERATOR_TYPE || result.resultType === XPathResult.ORDERED_NODE_ITERATOR_TYPE)) {
                        
                        let expectedNodes = [];
                        let expNode = expectedResult.iterateNext();
                        while (expNode) {
                            expectedNodes.push(expNode);
                            expNode = expectedResult.iterateNext();
                        }
                        
                        if (userNodes.length === expectedNodes.length) {
                            // En XPath a veces el orden no importa si lo que devuelve es un unordered set, pero el iterador en JS suele mantener el orden de documento
                            isCorrect = userNodes.every((n, i) => n === expectedNodes[i]);
                        }
                    }

                    exerciseStatus.classList.remove('hidden', 'success', 'error');
                    if (isCorrect) {
                        exerciseStatus.textContent = "¡Correcto!";
                        exerciseStatus.classList.add('success');
                        
                        if (parseInt(currentExerciseIndex) < exercisesForExamples[currentKey].length - 1) {
                            nextBtn.classList.remove('hidden');
                        } else {
                            exerciseStatus.textContent = "¡Completado!";
                            nextBtn.classList.add('hidden');
                        }
                    } else {
                        exerciseStatus.textContent = "Inténtalo de nuevo";
                        exerciseStatus.classList.add('error');
                        nextBtn.classList.add('hidden');
                    }
                } catch(e) {
                    console.error("Error al validar:", e);
                }
            }

        } catch (error) {
            resultOutput.innerHTML = `<span class="error-text">Error al evaluar XPath:\n${error.message}</span>`;
            resultCount.textContent = "Error";
            resultCount.className = "badge error";
        }
    };

    evaluateBtn.addEventListener('click', evaluateXPath);
    xpathInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            evaluateXPath();
        }
    });
});

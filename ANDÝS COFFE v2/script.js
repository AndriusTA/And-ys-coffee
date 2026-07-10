// Variable donde se almacena el total de la compra
let total = 0;

// Abre o cierra el carrito lateral
function toggleCart(){
    document.getElementById("cart").classList.toggle("open");
}

// Agrega productos al carrito
function add(nombre, precio){

    let items = document.getElementById("items");

    items.innerHTML += `
        <p>${nombre} - Q${precio}</p>
    `;

    total += precio;

    document.getElementById("total").textContent =
        "Total: Q" + total;
}

// Carrusel infinito
const grid = document.getElementById("gridcarousel");
const originalHTML = grid.innerHTML;
let autoScrollPaused = false;
let resumeTimer = null;

// Triplicar elementos para efecto infinito mejor
grid.innerHTML = originalHTML + originalHTML + originalHTML;

// Scroll inicial para empezar en el medio
setTimeout(() => {
    grid.scrollLeft = grid.scrollWidth / 3;
}, 100);

function pausarCarrusel(ms = 2000) {
    autoScrollPaused = true;

    if (resumeTimer) {
        clearTimeout(resumeTimer);
    }

    if (ms > 0) {
        resumeTimer = setTimeout(() => {
            autoScrollPaused = false;
            resumeTimer = null;
        }, ms);
    }
}

function detenerCarrusel() {
    autoScrollPaused = true;

    if (resumeTimer) {
        clearTimeout(resumeTimer);
        resumeTimer = null;
    }
}

function reanudarCarrusel() {
    autoScrollPaused = false;

    if (resumeTimer) {
        clearTimeout(resumeTimer);
        resumeTimer = null;
    }
}

// Animación continua suave
function animarCarrusel() {
    if (!autoScrollPaused) {
        grid.scrollLeft += 1.5;

        const maxScroll = grid.scrollWidth / 3;
        if (grid.scrollLeft >= maxScroll * 2) {
            grid.scrollLeft = maxScroll;
        }
    }

    requestAnimationFrame(animarCarrusel);
}

// Pausar al interactuar con el carrusel
['pointerdown', 'mousedown', 'touchstart', 'wheel'].forEach(eventName => {
    grid.addEventListener(eventName, () => pausarCarrusel(), { passive: true });
});

animarCarrusel();

function inicializarTarjetas() {
    const cards = document.querySelectorAll('.card');
    const preparaciones = {
        Latte: 'Se prepara con espresso recién hecho, leche vaporizada y una espuma suave que le da un sabor cremoso y equilibrado.',
        '3 Leches': 'Este postre se elabora con tres tipos de leche, dejando una textura muy suave y un sabor dulce y delicado.',
        Alfajores: 'Se arman con una masa tierna, rellena de dulce de leche y terminada con un toque artesanal que los hace irresistibles.',
        Panini: 'Se prepara con pan tostado, ingredientes calientes y una mezcla de sabores que se funden en cada bocado.',
        Matcha: 'Se mezcla el matcha con leche o agua, logrando una bebida fresca, aromática y con un sabor intenso.',
        Aperitivos: 'Se sirven con una combinación de ingredientes frescos y sabrosos, pensados para disfrutar en pequeñas porciones.',
        Capuccino: 'Se combina espresso, vapor de leche y espuma fina para lograr un café suave con un perfil aromático perfecto.',
        Croissant: 'Se hornea hasta obtener una corteza dorada y una miga ligera, ideal para disfrutar en el desayuno.'
    };

    cards.forEach((card) => {
        let isDragging = false;
        let startX = 0;
        let scrollLeftStart = 0;
        let clickTimer = null;

        const front = document.createElement('div');
        front.className = 'card-face card-front';

        const originalContent = card.innerHTML;
        front.innerHTML = originalContent;

        const image = front.querySelector('img');
        const info = front.querySelector('.info');

        let imageWrap = null;
        let overlay = null;

        if (image && info) {
            imageWrap = document.createElement('div');
            imageWrap.className = 'card-image-wrap';
            imageWrap.appendChild(image);

            overlay = document.createElement('button');
            overlay.type = 'button';
            overlay.className = 'card-overlay';
            overlay.textContent = 'Ver más';
            imageWrap.appendChild(overlay);

            front.innerHTML = '';
            front.appendChild(imageWrap);
            front.appendChild(info);
        }

        const inner = document.createElement('div');
        inner.className = 'card-inner';
        inner.appendChild(front);

        const back = document.createElement('div');
        back.className = 'card-face card-back';

        const title = card.querySelector('h3')?.textContent.trim() || 'Producto';
        const texto = preparaciones[title] || 'Preparación artesanal hecha con ingredientes frescos y con mucho cuidado.';

        back.innerHTML = `
            <h3>Preparación</h3>
            <p>${texto}</p>
        `;

        inner.appendChild(back);
        card.innerHTML = '';
        card.appendChild(inner);

        card.addEventListener('mouseenter', () => {
            card.classList.add('is-hovered');
            detenerCarrusel();
        });

        card.addEventListener('mouseleave', () => {
            card.classList.remove('is-hovered');
            reanudarCarrusel();
        });

        card.addEventListener('mousedown', (event) => {
            if (event.target.closest('button')) {
                return;
            }
            isDragging = true;
            startX = event.pageX - grid.offsetLeft;
            scrollLeftStart = grid.scrollLeft;
            card.classList.remove('is-flipped');
            detenerCarrusel();
            if (clickTimer) clearTimeout(clickTimer);
        });

        card.addEventListener('mousemove', (event) => {
            if (!isDragging) return;
            const x = event.pageX - grid.offsetLeft;
            const walk = (x - startX) * 1.2;
            grid.scrollLeft = scrollLeftStart - walk;
        });

        const endDrag = () => {
            if (!isDragging) return;
            isDragging = false;
            if (!card.classList.contains('is-flipped')) {
                reanudarCarrusel();
            }
        };

        card.addEventListener('mouseup', endDrag);
        card.addEventListener('mouseleave', endDrag);
        document.addEventListener('mouseup', endDrag);

        if (overlay) {
            overlay.addEventListener('click', (event) => {
                event.stopPropagation();
                card.classList.add('is-flipped');
                detenerCarrusel();
            });
        }

        back.addEventListener('click', () => {
            card.classList.remove('is-flipped');
            detenerCarrusel();
            if (!card.classList.contains('is-hovered')) {
                reanudarCarrusel();
            }
        });
    });
}

inicializarTarjetas();

// Scroll lento suave hacia la sección de menú
function scrollLento() {
    const target = document.getElementById('menu');
    const targetPosition = target.offsetTop;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    const duration = 2000; // 2 segundos (ajusta este valor para cambiar velocidad)
    let start = null;

    function animation(currentTime) {
        if (start === null) start = currentTime;
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        
        window.scrollTo(0, startPosition + distance * progress);
        
        if (progress < 1) {
            requestAnimationFrame(animation);
        }
    }
    
    requestAnimationFrame(animation);
}

// Base de datos local con la información e imágenes de tus productos
const productsData = {
    1: {
        title: "Capuchino Clásico",
        category: "Cafetería",
        desc: "Nuestra taza emblema. Hecha con granos de café guatemalteco de estricta altura recién tostados, combinada con leche fresca al vapor en un texturizado perfecto y un toque de cacao puro espolvoreado.",
        price: "Q 22.00",
        img: "watermarked_img_15792753072224475963.png"
    },
    2: {
        title: "Tartaleta de Frutas",
        category: "Repostería Fina",
        desc: "Fina costra de masa sablé de mantequilla horneada al punto, rellena con una aterciopelada crema pastelera cocinada a fuego lento con vainas de vainilla y coronada de frescas rodajas de kiwi, fresas, moras y un glaseado de damascos.",
        price: "Q 35.00",
        img: "watermarked_img_12437769030138555289.png"
    },
    3: {
        title: "Panini Prosciutto y Pesto",
        category: "Salados",
        desc: "Rústica ciabatta artesanal crocante untada con un aromático pesto de albahaca fresca y piñones de la casa, láminas de prosciutto italiano premium curado y suave queso mozzarella fundido a la plancha.",
        price: "Q 45.00",
        img: "watermarked_img_6138016001968386327.png"
    },
    4: {
        title: "Avocado & Egg Toast",
        category: "Salados",
        desc: "Rebanada gruesa de pan de masa madre rústico untado con mantequilla, cubierto con un untuoso puré de aguacate sazonado con limón y hojuelas de chile, coronado con dos huevos poché perfectamente líquidos.",
        price: "Q 38.00",
        img: "watermarked_img_12437769030138555289.png"
    },
    5: {
        title: "Cold Brew Citrus",
        category: "Cafetería",
        desc: "Nuestra refrescante infusión de café premium extraída en frío por goteo lento durante 16 horas, balanceando la acidez perfecta con toques de agua tónica y un refrescante gajo de naranja roja deshidratada.",
        price: "Q 26.00",
        img: "watermarked_img_5001482483553960991.png"
    },
    6: {
        title: "Alfajores Artesanales",
        category: "Repostería Fina",
        desc: "Un clásico rioplatense. Tapitas ultra tiernas horneadas con fécula de maíz y mantequilla de calidad que se deshacen en la boca, rellenos de abundante dulce de leche repostero y los bordes rebozados en coco fino.",
        price: "Q 18.00",
        img: "watermarked_img_626250991867700669.png"
    }
};

// Filtrado interactivo de categorías
function filterCategory(category) {
    const buttons = document.querySelectorAll('.category-btn');
    
    // Resetear las clases de todos los botones a inactivos
    buttons.forEach(btn => {
        btn.classList.remove('active');
        btn.classList.add('inactive');
    });
    
    // Activar el botón presionado
    const activeBtn = document.getElementById(`btn-${category}`);
    if (activeBtn) {
        activeBtn.classList.remove('inactive');
        activeBtn.classList.add('active');
    }

    // Filtrar los elementos en el Grid
    const products = document.querySelectorAll('.product-item');
    products.forEach(product => {
        const itemCategory = product.getAttribute('data-category');
        if (category === 'todos' || itemCategory === category) {
            product.style.display = 'flex';
            setTimeout(() => { product.style.opacity = '1'; }, 50);
        } else {
            product.style.opacity = '0';
            setTimeout(() => { product.style.display = 'none'; }, 200);
        }
    });
}

// Abrir la Ficha de Producto Dinámica (Modal)
function openProductModal(id) {
    const data = productsData[id];
    if (!data) return;

    // Inyectar datos en el modal HTML
    document.getElementById('modal-title').textContent = data.title;
    document.getElementById('modal-tag').textContent = data.category;
    document.getElementById('modal-desc').textContent = data.desc;
    document.getElementById('modal-price').textContent = data.price;
    document.getElementById('modal-image').src = data.img;
    document.getElementById('modal-image').alt = data.title;

    // Configurar enlace personalizado directo hacia WhatsApp
    const whatsappNumber = "50212345678"; // Reemplázalo con tu número real de la tienda
    const message = encodeURIComponent(`¡Hola! Me interesa ordenar el siguiente producto de Andy's: *${data.title}* con precio de ${data.price}.`);
    document.getElementById('modal-whatsapp-btn').href = `https://wa.me/${whatsappNumber}?text=${message}`;

    // Mostrar modal en pantalla y congelar scroll trasero
    const modal = document.getElementById('product-modal');
    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
}

// Cerrar la Ficha de Producto
function closeProductModal() {
    const modal = document.getElementById('product-modal');
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
}
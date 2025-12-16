document.addEventListener('DOMContentLoaded', () => {
    // Скролл хедера
    window.addEventListener('scroll', () => {
        document.querySelector('header').classList.toggle('scrolled', window.scrollY > 50);
    });

    // Плавный скролл
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Параллакс hero
    window.addEventListener('scroll', () => {
        const hero = document.querySelector('.hero');
        hero.style.backgroundPositionY = `${window.pageYOffset * 0.5}px`;
    });

    // Анимация появления элементов
    const elements = document.querySelectorAll('.card, .team-member, .news-item, .review');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(el => observer.observe(el));

    // Форма контактов
    document.getElementById('contactForm').addEventListener('submit', e => {
        e.preventDefault();
        alert('Спасибо! Сообщение отправлено (симуляция).');
        e.target.reset();
    });

    // === ИНТЕРАКТИВНАЯ ТАБЛИЦА ===
    const partsData = [
        {id:"K-001", name:"Колесо цельнокатное 957мм", cat:"Колёса", price:45000, stock:true},
        {id:"KP-101", name:"Колесная пара РУ1-950", cat:"Колёсные пары", price:185000, stock:true},
        {id:"BR-201", name:"Боковая рама 18-100", cat:"Тележки", price:120000, stock:false},
        {id:"T-301", name:"Тормозная колодка", cat:"Тормоза", price:2500, stock:true},
        {id:"P-401", name:"Подшипник буксовый", cat:"Подшипники", price:32000, stock:true},
        {id:"A-501", name:"Ось колесной пары", cat:"Оси", price:85000, stock:false},
        {id:"K-002", name:"Колесо с бандажом", cat:"Колёса", price:38000, stock:true},
        {id:"BR-202", name:"Надрессорная балка", cat:"Тележки", price:95000, stock:true},
        {id:"KP-102", name:"Колесная пара РВ2Ш", cat:"Колёсные пары", price:198000, stock:true},
        {id:"T-302", name:"Тормозной башмак", cat:"Тормоза", price:8500, stock:false}
    ];

    const tbody = document.querySelector('#partsTable tbody');
    const search = document.getElementById('tableSearch');
    const count = document.getElementById('foundCount');

    function render(data) {
        tbody.innerHTML = '';
        data.forEach(part => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${part.id}</td>
                <td>${part.name}</td>
                <td>${part.cat}</td>
                <td>${part.price.toLocaleString()} ₽</td>
                <td>${part.stock ? 'В наличии' : 'Под заказ'}</td>
                <td><button class="btn">${part.stock ? 'В корзину' : 'Уточнить'}</button></td>
            `;
            tr.addEventListener('click', () => tr.classList.toggle('selected'));
            tbody.appendChild(tr);
        });
        count.textContent = data.length;
    }

    search.addEventListener('input', () => {
        const q = search.value.toLowerCase();
        const filtered = partsData.filter(p => 
            p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q)
        );
        render(filtered);
    });

    render(partsData);
});
document.addEventListener("DOMContentLoaded", () => {

    // Adiciona produto ao carrinho na página de produtos
    const addToCartButtons = document.querySelectorAll('.adicionar-carrinho');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            const card = button.closest('.card');
            const productName = card.getAttribute('data-name');
            const productPrice = parseFloat(card.getAttribute('data-price'));

            const product = {
                name: productName,
                price: productPrice
            };

            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            cart.push(product);
            localStorage.setItem('cart', JSON.stringify(cart));

            alert(`${productName} foi adicionado ao carrinho!`);
        });
    });

    // Exibe o carrinho na página de carrinhos.html
    const cardItensContainer = document.getElementById('card-itens-container');
    const cardTotalValue = document.getElementById('card-total-value');
    const checkoutBtn = document.getElementById('check-btn');
    const limparTabela = document.getElementById('limpar-pedido');

    if (cardItensContainer && cardTotalValue) {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        let total = 0;

        if (cart.length === 0) {
            cardItensContainer.innerHTML = "<p>Seu carrinho está vazio!</p>";
        } else {
            cardItensContainer.innerHTML = "";
            cart.forEach(product => {
                const cartItem = document.createElement('div');
                cartItem.classList.add('cart-item');

                cartItem.innerHTML = `
                    <span>${product.name}</span>
                    <span>R$ ${product.price.toFixed(2)}</span>
                `;

                cardItensContainer.appendChild(cartItem);
                total += product.price;
            });
        }

        cardTotalValue.textContent = `R$ ${total.toFixed(2)}`;

        // Envio via WhatsApp
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => {
                const numeroWhatsapp = '5515992710478';
                let mensagem = "Olá! Gostaria de fazer o seguinte pedido:\n\n";

                cart.forEach(product => {
                    mensagem += `- ${product.name} (R$ ${product.price.toFixed(2)})\n`;
                });

                mensagem += `\n*Total: R$ ${total.toFixed(2)}*`;

                const urlWhatsapp = `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(mensagem)}`;
                window.open(urlWhatsapp, '_blank');

                // Limpa o carrinho após envio
                localStorage.removeItem('cart');
                location.reload();
            });
        }

        // Botão de limpar pedido
        if (limparTabela) {
            limparTabela.addEventListener('click', () => {
                localStorage.removeItem('cart');
                location.reload();
            });
        }
    }

});

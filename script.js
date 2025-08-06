const fileInput = document.getElementById('formFile');
const titleInput = document.getElementById('title');
const descriptionInput = document.getElementById('description');
const button = document.getElementById('bt-upload');
const artContainer = document.getElementById('art-container');
const modal = document.getElementById('image-modal');
const modalImage = document.getElementById('modal-image');
const closeModal = document.querySelector('.close-modal');

// Tenta carregar a lista do localStorage. Se não existir, começa com uma lista vazia.
let artList = JSON.parse(localStorage.getItem('minhaGaleria')) || [];

// Função que desenha a galeria inteira na tela.
function renderArt() {
    artContainer.innerHTML = ''; // Limpa para não duplicar
    artList.forEach((artPiece, index )=> {

        addArtToDOM(artPiece, index);
    });
}

// Função que cria o HTML para um item e o adiciona à página.
function addArtToDOM(artPiece, index) {
    const card = document.createElement('div');
    card.className = 'art-card';

    const img = document.createElement('img');

    img.src = artPiece.fileData;
    img.alt = artPiece.title;

    img.addEventListener('click', () => {
        openModal(artPiece.fileData);
    });

    const cardTitle = document.createElement('h3');
    cardTitle.textContent = artPiece.title;

    const cardDescription = document.createElement('p');
    cardDescription.textContent = artPiece.description;

    const cardDelete = document.createElement('span');
    cardDelete.className = 'delete';
    cardDelete.textContent = '🗑️';

    cardDelete.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteItem(index);
    });

    card.appendChild(img);
    card.appendChild(cardTitle);
    card.appendChild(cardDescription);
    card.appendChild(cardDelete);

    artContainer.appendChild(card);
}

// Função para salvar a lista inteira no localStorage
function saveArtList() {
    localStorage.setItem('minhaGaleria', JSON.stringify(artList));
}

function upload() {
    const files = fileInput.files;
    const title = titleInput.value;
    const description = descriptionInput.value;

    Array.from(files).forEach(file => {
        const reader = new FileReader();

        reader.onload = () => {
            const artPiece = {
                fileData: reader.result,
                title: title,
                description: description
            };

            artList.push(artPiece); // Adiciona na lista
            addArtToDOM(artPiece, artList.length - 1);  // Adiciona o novo card na tela
            saveArtList();        // Salva a lista atualizada no localStorage
        };

        // Inicia a leitura do arquivo, convertendo-o para Data URL
        reader.readAsDataURL(file);
    });

    // Limpa os campos do formulário após o início do processamento
    fileInput.value = '';
    titleInput.value = '';
    descriptionInput.value = '';
}

button.addEventListener('click', upload);

function openModal(imageSrc) {
    modalImage.src = imageSrc;
    modal.style.display = 'flex';
}

function closeModalFunction() {
    modal.style.display = 'none';
}

closeModal.addEventListener('click', closeModalFunction);

modal.addEventListener('click', (event) => {
    if (event.target === modal) {
        closeModalFunction();
    }
});

// Função para deletar um card
function deleteItem(index) {
    artList.splice(index, 1);
    saveArtList();
    renderArt();
}


// Ao carregar a página, desenha a galeria que foi carregada do localStorage
renderArt();

console.log(artList);
#!/bin/bash

# Script para otimizar imagens do site Nooma Digital
# Reduz tamanho de 2-3MB para ~100-200KB

set -e

IMG_DIR="img"
QUALITY=80
MAX_WIDTH=1200

echo "==================================="
echo "  Otimizador de Imagens - Nooma"
echo "==================================="
echo ""

# Verificar se cwebp está instalado
if ! command -v cwebp &> /dev/null; then
    echo "Instalando webp via Homebrew..."
    brew install webp
fi

# Verificar se ImageMagick está instalado
if ! command -v convert &> /dev/null; then
    echo "Instalando ImageMagick via Homebrew..."
    brew install imagemagick
fi

# Criar diretório de backup
BACKUP_DIR="${IMG_DIR}/backup_originais"
mkdir -p "$BACKUP_DIR"

echo "Processando imagens em ${IMG_DIR}/..."
echo ""

# Lista de imagens grandes para otimizar
IMAGES=(
    "sistemas_robustos.png"
    "desenvolvimento_agil.png"
    "integracoes.png"
    "arquitetura_modernizacao.png"
    "sistemas_empresariais.png"
    "web_mob.png"
    "integracao_sistemas.png"
    "ia_aceleracao.png"
    "emp_soluc.png"
    "lanc_rapido.png"
    "manut.png"
)

for img in "${IMAGES[@]}"; do
    if [ -f "${IMG_DIR}/${img}" ]; then
        echo "Processando: ${img}"

        # Tamanho original
        ORIGINAL_SIZE=$(du -h "${IMG_DIR}/${img}" | cut -f1)

        # Backup do original
        if [ ! -f "${BACKUP_DIR}/${img}" ]; then
            cp "${IMG_DIR}/${img}" "${BACKUP_DIR}/${img}"
            echo "  - Backup criado"
        fi

        # Redimensionar PNG (máximo 1200px de largura)
        convert "${IMG_DIR}/${img}" \
            -resize "${MAX_WIDTH}x>" \
            -quality 85 \
            -strip \
            "${IMG_DIR}/${img}"

        # Converter para WebP
        WEBP_NAME="${img%.png}.webp"
        cwebp -q ${QUALITY} "${IMG_DIR}/${img}" -o "${IMG_DIR}/${WEBP_NAME}" 2>/dev/null

        # Tamanhos finais
        PNG_SIZE=$(du -h "${IMG_DIR}/${img}" | cut -f1)
        WEBP_SIZE=$(du -h "${IMG_DIR}/${WEBP_NAME}" | cut -f1)

        echo "  - Original: ${ORIGINAL_SIZE} -> PNG: ${PNG_SIZE} | WebP: ${WEBP_SIZE}"
        echo ""
    fi
done

echo "==================================="
echo "  Otimização concluída!"
echo "==================================="
echo ""
echo "Backups salvos em: ${BACKUP_DIR}/"
echo ""
echo "Próximo passo: Atualizar HTML para usar WebP com fallback:"
echo ""
echo '<picture>'
echo '  <source srcset="img/exemplo.webp" type="image/webp">'
echo '  <img src="img/exemplo.png" alt="Descrição" loading="lazy">'
echo '</picture>'
echo ""

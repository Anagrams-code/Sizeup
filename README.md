# SIZE UP. website

GitHub Pages向けの静的サイトです。公開サイトは https://anagrams-code.github.io/Sizeup/ 。

## 商品・価格の管理

- TOP → ITEMS → 商品詳細 → MERCARI の導線です。
- 商品情報は `products.js` の `SIZEUP_PRODUCTS` を参照します。追加順、実寸、状態、写真、選定理由を保持して更新します。
- 出品対応・商品更新の依頼時に、メルカリの公開価格・購入URLを照合してHPへ反映します。
- 価格が下がった商品は、元価格を保持して取り消し線・現在価格・`Price Down` を一覧と詳細に表示します。
- 画面と静的HTMLで同じ価格表示を使うため、`price-display.js` を `app.js` より前に読み込みます。
- 詳細な手順は [PRODUCT_REGISTRATION.md](PRODUCT_REGISTRATION.md)、変更・検証記録は [CHANGE_REVIEW.md](CHANGE_REVIEW.md) を参照してください。

## 構成

`index.html`、`style.css`、`app.js`、`price-display.js`、`products.js`、`items/`、`assets/` を既存の構成で配置します。過去版は `archive/` に保持します。

Instagram: https://www.instagram.com/sizeup20270101/

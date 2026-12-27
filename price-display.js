/* Shared by the browser and the Mercari sync script. */
(function (root, factory) {
  const pricing = factory();
  if (typeof module === 'object' && module.exports) module.exports = pricing;
  if (root) root.SIZEUP_PRICING = pricing;
})(typeof window === 'undefined' ? null : window, function () {
  const validPrice = value => Number.isInteger(value) && value > 0;
  const yen = value => '¥' + value.toLocaleString('ja-JP');
  const isReduced = product => !product.sold && validPrice(product.price) &&
    validPrice(product.originalPrice) && product.originalPrice > product.price;

  function render(product) {
    if (product.sold) return 'SOLD OUT';
    if (!validPrice(product.price)) return '価格確認中';
    const current = '<span class="price-current"><span class="visually-hidden">現在価格 </span>' +
      yen(product.price) + '</span>';
    if (!isReduced(product)) return '<span class="price-display">' + current + '</span>';
    return '<span class="price-display price-display--reduced">' +
      '<span class="price-values">' +
      '<del class="price-original"><span class="visually-hidden">旧価格 </span>' +
      yen(product.originalPrice) + '</del>' +
      '<span class="price-arrow" aria-hidden="true">→</span>' + current + '</span>' +
      '<span class="price-down" lang="en">Price Down</span></span>';
  }

  return { render, isReduced };
});

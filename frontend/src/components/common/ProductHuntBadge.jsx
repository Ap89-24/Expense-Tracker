import React from 'react';

const ProductHuntBadge = ({ className = "", width = 250, height = 54 }) => {
  return (
    <a
      href="https://www.producthunt.com/products/expense-tracker-12?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-expense-tracker-18"
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block transition-all duration-300 hover:scale-[1.04] active:scale-98 ${className}`}
    >
      <img
        src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1237374&theme=light&t=1788354723184"
        alt="Expense Tracker - Your Money, Finally Under Control | Product Hunt"
        width={width}
        height={height}
        className="h-auto max-w-full rounded-xl shadow-lg shadow-black/20 border border-white/10 hover:shadow-2xl transition-all duration-300"
      />
    </a>
  );
};

export default ProductHuntBadge;

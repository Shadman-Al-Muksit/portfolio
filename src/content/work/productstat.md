---
title: "ProductStat Commerce"
question: "What happens to a sale after an item is returned?"
category: "Commerce analytics"
summary: "An order can be delivered, returned and refunded on three different dates. I used a demo store to trace those events through one sales report."
image: "/images/work/productstat.webp"
imageAlt: "ProductStat report showing the synthetic store’s net delivered merchandise value after accepted returns."
mobileImage: "/images/work/productstat-detail.webp"
mobileCaption: "After accepted returns, the demo store’s net delivered merchandise value is BDT 36,291,290."
imageCaption: "The merchandise chart tracks deliveries over time. The panel on the right deducts the value of items accepted for return."
sourceUrl: "https://github.com/Shadman-Al-Muksit/productstat-commerce"
sourceLabel: "View ProductStat on GitHub"
---

## My contribution

ProductStat is my portfolio project for exploring how a Bangladesh retailer could track products after checkout. I used a synthetic store with 25,000 historical orders to follow a sale from its order line through delivery, inspection and refund. Each reporting measure can be traced to the records that contribute to it.

## Reading the evidence

In the demo report below, customers ordered 48 units of Studio Chair 60. The store delivered 47 and accepted one return. The delivered merchandise was worth BDT 420,180. After the return, the store retained BDT 411,240 of that value.

![Product comparison showing 48 units ordered, 47 delivered and one returned for Studio Chair 60.](/images/work/productstat-products.webp)

*The first product row shows why a manager needs both the unit counts and the money columns.*

## When a refund would count twice

A reporting test makes the timing easier to follow. Three units priced at BDT 100 each share a BDT 30 discount, making each unit worth BDT 90. All three arrive. On 10 February, staff accept one unit back, reducing retained merchandise from BDT 270 to BDT 180. On 11 February, staff confirm the BDT 90 cash refund. The refund updates the cash report. Retained merchandise stays at BDT 180.

The order history, screenshots and transactions come from a demonstration environment. They show how the report behaves under these conditions. Commercial impact would require records from an operating merchant.

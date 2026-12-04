import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowRight, Heart, Menu, Minus, Plus,
  Search, ShoppingBag, Trash2, User, X
} from 'lucide-react'
import './styles.css'
import { supabase } from './supabase'

const products = [
  { id: 1, name: 'Form Lounge Chair', category: 'Furniture', price: 890, image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=85', color: '#d5c6b4', badge: 'Bestseller' },
  { id: 2, name: 'Contour Side Table', category: 'Furniture', price: 420, image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=900&q=85', color: '#9e9a90' },
  { id: 3, name: 'Atelier Desk Lamp', category: 'Lighting', price: 260, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85', color: '#c1a269', badge: 'New' },
  { id: 4, name: 'Meridian Sofa', category: 'Furniture', price: 2480, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85', color: '#78907a' },
  { id: 5, name: 'Arc Floor Lamp', category: 'Lighting', price: 540, image: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=900&q=85', color: '#a89b88' },
  { id: 6, name: 'Sculpt Vase', category: 'Objects', price: 185, image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=85', color: '#c7c1b5' },
  { id: 59, name: 'Oval Fluted Pedestal Dining Set', category: 'Furniture', furnitureType: 'Dining', price: 95000, currency: 'KSh', image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=85', color: '#d7d0c4', badge: 'Dining', variants: ['6-Seater'] },
  { id: 60, name: 'Keenu L-Shape Sectional Sofa', category: 'Furniture', furnitureType: 'Sofa', price: 125000, currency: 'KSh', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85', color: '#d5d1c8', badge: 'Sectional', variants: ['5-Seater', '6-Seater'] },
  { id: 61, name: 'Bison Three-Piece Living Set', category: 'Furniture', furnitureType: 'Living Room', price: 98000, currency: 'KSh', image: 'https://images.unsplash.com/photo-1550254478-ead40cc54513?auto=format&fit=crop&w=900&q=85', color: '#d0ccc2', variants: ['3-Seater + Chairs'] },
  { id: 62, name: 'Bison Glass Coffee Table', category: 'Furniture', furnitureType: 'Coffee Table', price: 48000, currency: 'KSh', image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=900&q=85', color: '#17253a', badge: 'New', variants: ['Standard'] },
  { id: 63, name: 'Oval Modern Dining Set', category: 'Furniture', furnitureType: 'Dining', price: 88000, currency: 'KSh', image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=85', color: '#e2ded3', variants: ['6-Seater'] },
  { id: 64, name: 'Classic Beige Coffee Table Set', category: 'Furniture', furnitureType: 'Coffee Table', price: 42000, currency: 'KSh', image: 'https://images.unsplash.com/photo-1532581140115-3e355d1ed1de?auto=format&fit=crop&w=900&q=85', color: '#d8d2c7', variants: ['2 Pieces'] },
  { id: 65, name: 'Six-Seater Circular Dining Set', category: 'Furniture', furnitureType: 'Dining', price: 115000, currency: 'KSh', image: 'https://images.unsplash.com/photo-1604578762246-41134e37f9cc?auto=format&fit=crop&w=900&q=85', color: '#c6bbb0', variants: ['6-Seater'] },
  { id: 66, name: 'White High-Gloss Layered Coffee Table', category: 'Furniture', furnitureType: 'Coffee Table', price: 36000, currency: 'KSh', image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=900&q=85', color: '#eeece5', badge: 'Modern', variants: ['Standard'] },
  { id: 67, name: 'Christelle Three-Piece Sectional Sofa', category: 'Furniture', furnitureType: 'Sofa', price: 110000, currency: 'KSh', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85', color: '#aaa89f', variants: ['3-Piece'] },
  { id: 68, name: 'Modern White Living Room Set', category: 'Furniture', furnitureType: 'Living Room', price: 185000, currency: 'KSh', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85', color: '#ece9df', badge: 'Premium', variants: ['Sofa + Chairs'] },
  { id: 69, name: 'Ivory Upholstered Sofa Set', category: 'Furniture', furnitureType: 'Sofa', price: 138000, currency: 'KSh', image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=900&q=85', color: '#e8e3da', variants: ['3-Seater', '5-Seater'] },
  { id: 70, name: 'Walnut Dining Set with Upholstered Chairs', category: 'Furniture', furnitureType: 'Dining', price: 92000, currency: 'KSh', image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=85', color: '#b7a58e', variants: ['6-Seater', '8-Seater'] },
  { id: 71, name: 'Gold-Carved Six-Seater Dining Set', category: 'Furniture', furnitureType: 'Dining', price: 145000, currency: 'KSh', image: 'https://images.unsplash.com/photo-1604578762246-41134e37f9cc?auto=format&fit=crop&w=900&q=85', color: '#8f7a57', badge: 'Statement', variants: ['6-Seater'] },
  { id: 72, name: 'Dark Wood Storage Coffee Table', category: 'Furniture', furnitureType: 'Coffee Table', price: 56000, currency: 'KSh', image: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=900&q=85', color: '#9a7a5d', variants: ['Standard'] },
  { id: 73, name: 'Rattan Glass-Top Coffee Table', category: 'Furniture', furnitureType: 'Coffee Table', price: 39000, currency: 'KSh', image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=900&q=85', color: '#b7a17d', variants: ['Standard'] },
  { id: 7, name: 'Budget & Mainstream Sneakers', category: 'Shoes', shoeType: 'Budget', price: 600, priceLabel: 'KSh 600–3,000', currency: 'KSh', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85', color: '#e9e4dc', badge: 'Bestseller', variants: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'] },
  { id: 8, name: 'Nike Air Force 1', category: 'Shoes', shoeType: 'Mainstream', price: 4500, priceLabel: 'KSh 4,500–5,200', currency: 'KSh', image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=900&q=85', color: '#d8ddd5', variants: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'] },
  { id: 9, name: 'Puma Suede Classic', category: 'Shoes', shoeType: 'Mainstream', price: 3500, priceLabel: 'KSh 3,500–3,800', currency: 'KSh', image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85', color: '#d9d2c8', variants: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'] },
  { id: 19, name: 'Vans Old Skool', category: 'Shoes', shoeType: 'Mainstream', price: 2800, priceLabel: 'KSh 2,800–3,200', currency: 'KSh', image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85', color: '#d6cdbf', badge: 'Popular', variants: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'] },
  { id: 20, name: 'ALagzi Sneakers', category: 'Shoes', shoeType: 'Affordable', price: 789, priceLabel: 'KSh 789–1,500', currency: 'KSh', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85', color: '#ccd1c5', variants: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'] },
  { id: 21, name: 'Clarks Formal Shoes', category: 'Shoes', shoeType: 'Formal', price: 5000, priceLabel: 'KSh 5,000–5,500', currency: 'KSh', image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=900&q=85', color: '#a99a88', variants: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'] },
  { id: 22, name: 'Christian Louboutin', category: 'Shoes', shoeType: 'Luxury', price: 259000, currency: 'KSh', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85', color: '#c9b8af', badge: 'Luxury', variants: ['EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43'] },
  { id: 23, name: 'Versace Sneakers', category: 'Shoes', shoeType: 'Celebrity Style', price: 119000, currency: 'KSh', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85', color: '#cacbbf', badge: 'Celebrity', variants: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'] },
  { id: 24, name: 'Louis Vuitton Sneakers', category: 'Shoes', shoeType: 'Celebrity Style', price: 92000, currency: 'KSh', image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85', color: '#cbd1c5', badge: 'Celebrity', variants: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'] },
  { id: 25, name: 'Nike Dunk Low', category: 'Shoes', shoeType: 'Premium', price: 175000, currency: 'KSh', image: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&w=900&q=85', color: '#d8d4c9', badge: 'Premium', variants: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'] },
  { id: 26, name: 'Pharell x Adidas NMD', category: 'Shoes', shoeType: 'Premium', price: 21000, currency: 'KSh', image: 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&w=900&q=85', color: '#cbd3cc', badge: 'Premium', variants: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'] },
  { id: 27, name: 'Zegna Wing-Tip Brogues', category: 'Shoes', shoeType: 'Formal', price: 41300, currency: 'KSh', image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=900&q=85', color: '#9c8c79', variants: ['EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43'] },
  { id: 30, name: 'Santonis Handcrafted Shoes', category: 'Shoes', shoeType: 'Formal', price: 41300, currency: 'KSh', image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=900&q=85', color: '#aa9b86', badge: 'Handcrafted', variants: ['EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43'] },
  { id: 28, name: 'SHJO Training Boots', category: 'Shoes', shoeType: 'Safety & Work', price: 1970, currency: 'KSh', image: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=900&q=85', color: '#b4ad9e', variants: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'] },
  { id: 29, name: 'Genuine Leather School Shoes', category: 'Shoes', shoeType: 'School', price: 1000, priceLabel: 'KSh 1,000–2,500', currency: 'KSh', image: 'https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?auto=format&fit=crop&w=900&q=85', color: '#cabba7', variants: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'] },
  { id: 31, name: 'Christian Louboutin — Prezzo', category: 'Shoes', shoeType: 'Luxury', price: 105000, currency: 'KSh', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85', color: '#b8a89f', badge: 'Luxury', variants: ['EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43'] },
  { id: 32, name: 'Exotic-Skin Luxury Shoes', category: 'Shoes', shoeType: 'Luxury', price: 400000, priceLabel: 'Over KSh 400,000', currency: 'KSh', image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=900&q=85', color: '#9c8d7c', badge: 'Exotic', variants: ['EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43'] },
  { id: 10, name: 'Mitumba — Single Item (Gikomba)', category: 'Clothing', clothingType: 'Mitumba', price: 50, priceLabel: 'KSh 50–400', currency: 'KSh', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85', color: '#e3ded5', badge: 'Gikomba', variants: ['XS', 'S', 'M', 'L', 'XL'] },
  { id: 11, name: 'Mitumba — Premium / Near-New', category: 'Clothing', clothingType: 'Mitumba', price: 500, priceLabel: 'KSh 500–2,000', currency: 'KSh', image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85', color: '#b8b8a5', badge: 'Near-new', variants: ['XS', 'S', 'M', 'L', 'XL'] },
  { id: 12, name: 'Mitumba Bale — Mixed, Grade 1', category: 'Clothing', clothingType: 'Mitumba Bale', price: 10000, priceLabel: 'KSh 10,000–35,000', currency: 'KSh', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85', color: '#c9c1b6', variants: ['Mixed bale'] },
  { id: 33, name: 'Maasai Shuka with Beadwork', category: 'Clothing', clothingType: 'Traditional', price: 50000, priceLabel: 'KSh 50,000–150,000', currency: 'KSh', image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85', color: '#bc5b4a', badge: 'Beaded', variants: ['Standard'] },
  { id: 34, name: 'Gomesi — Cotton', category: 'Clothing', clothingType: 'Traditional', price: 13000, priceLabel: 'KSh 13,000+', currency: 'KSh', image: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=900&q=85', color: '#d7b5ae', variants: ['XS', 'S', 'M', 'L', 'XL'] },
  { id: 35, name: 'Gomesi — Silk / Embroidered', category: 'Clothing', clothingType: 'Traditional', price: 50000, priceLabel: 'KSh 50,000+', currency: 'KSh', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=85', color: '#d4bdcf', badge: 'Embroidered', variants: ['XS', 'S', 'M', 'L', 'XL'] },
  { id: 36, name: 'Dirac — Swahili', category: 'Clothing', clothingType: 'Traditional', price: 2000, priceLabel: 'KSh 2,000–10,000+', currency: 'KSh', image: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=900&q=85', color: '#d9c2b4', variants: ['XS', 'S', 'M', 'L', 'XL'] },
  { id: 37, name: 'Kaunda Suit', category: 'Clothing', clothingType: 'Suit', price: 5500, priceLabel: 'KSh 5,500', currency: 'KSh', image: 'https://images.unsplash.com/photo-1598808503746-f34c53b9323e?auto=format&fit=crop&w=900&q=85', color: '#d2cfbf', variants: ['S', 'M', 'L', 'XL', 'XXL'] },
  { id: 38, name: 'Boubou Kaftan', category: 'Clothing', clothingType: 'Kaftan', price: 699, priceLabel: 'KSh 699–799', currency: 'KSh', image: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=900&q=85', color: '#c7b7a1', variants: ['S', 'M', 'L', 'XL'] },
  { id: 39, name: 'Buy More Mall Maxi Dress', category: 'Clothing', clothingType: 'Dress', price: 699, priceLabel: 'KSh 699–1,099', currency: 'KSh', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=85', color: '#cbd0bd', variants: ['XS', 'S', 'M', 'L', 'XL'] },
  { id: 40, name: 'Bodycon Dress', category: 'Clothing', clothingType: 'Dress', price: 699, priceLabel: 'KSh 699–1,299', currency: 'KSh', image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=85', color: '#c69e96', variants: ['XS', 'S', 'M', 'L', 'XL'] },
  { id: 41, name: 'Velvet Evening Gown', category: 'Clothing', clothingType: 'Evening Wear', price: 1499, priceLabel: 'KSh 1,499', currency: 'KSh', image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=85', color: '#5a4d67', badge: 'Evening', variants: ['XS', 'S', 'M', 'L', 'XL'] },
  { id: 42, name: "Men's T-shirts — 3-Pack", category: 'Clothing', clothingType: 'Menswear', price: 650, priceLabel: 'KSh 650', currency: 'KSh', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85', color: '#d5d1c5', variants: ['S', 'M', 'L', 'XL', 'XXL'] },
  { id: 43, name: "Men's Slim-Fit Jeans", category: 'Clothing', clothingType: 'Menswear', price: 805, priceLabel: 'KSh 805+', currency: 'KSh', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85', color: '#9ca8b3', variants: ['28', '30', '32', '34', '36'] },
  { id: 44, name: "Men's Official Trousers — 2-Pack", category: 'Clothing', clothingType: 'Menswear', price: 2089, priceLabel: 'KSh 2,089', currency: 'KSh', image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=85', color: '#aaa99e', variants: ['28', '30', '32', '34', '36'] },
  { id: 45, name: "Men's Cotton Shirts — 5-Pack", category: 'Clothing', clothingType: 'Menswear', price: 3666, priceLabel: 'KSh 3,666', currency: 'KSh', image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85', color: '#bbc1b8', variants: ['S', 'M', 'L', 'XL', 'XXL'] },
  { id: 46, name: 'Oxford Dress Shoes', category: 'Clothing', clothingType: 'Footwear', price: 1192, priceLabel: 'KSh 1,192', currency: 'KSh', image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=900&q=85', color: '#9a7b64', variants: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11'] },
  { id: 47, name: 'Vivo Fashion Drop-Waist Maxi Dress', category: 'Clothing', clothingType: 'Designer', price: 7400, priceLabel: 'KSh 7,400', currency: 'KSh', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=85', color: '#cbbd9f', badge: 'Vivo Fashion', variants: ['XS', 'S', 'M', 'L', 'XL'] },
  { id: 48, name: 'Myst Kenya Dress / Jacket', category: 'Clothing', clothingType: 'Designer', price: 13500, priceLabel: 'KSh 13,500–18,000', currency: 'KSh', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85', color: '#aeb4a5', badge: 'Myst Kenya', variants: ['XS', 'S', 'M', 'L', 'XL'] },
  { id: 49, name: 'Nawiri Skirt Set', category: 'Clothing', clothingType: 'Designer', price: 6240, priceLabel: 'KSh 6,240–8,500', currency: 'KSh', image: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=900&q=85', color: '#cdbca8', badge: 'Nawiri', variants: ['XS', 'S', 'M', 'L', 'XL'] },
  { id: 50, name: 'Nawiri Denim Pants', category: 'Clothing', clothingType: 'Designer', price: 6950, priceLabel: 'KSh 6,950', currency: 'KSh', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85', color: '#9da9b1', badge: 'Nawiri', variants: ['28', '30', '32', '34', '36'] },
  { id: 51, name: 'Nawiri Sweater', category: 'Clothing', clothingType: 'Designer', price: 3950, priceLabel: 'KSh 3,950', currency: 'KSh', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85', color: '#b8aa98', badge: 'Nawiri', variants: ['XS', 'S', 'M', 'L', 'XL'] },
  { id: 52, name: 'Kitu Kali Tee', category: 'Clothing', clothingType: 'Streetwear', price: 999, priceLabel: 'KSh 999', currency: 'KSh', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85', color: '#d2c8ba', badge: 'Kitu Kali', variants: ['XS', 'S', 'M', 'L', 'XL'] },
  { id: 53, name: 'Kitu Kali Hoodie', category: 'Clothing', clothingType: 'Streetwear', price: 1999, priceLabel: 'KSh 1,999', currency: 'KSh', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85', color: '#b7b9b0', badge: 'Kitu Kali', variants: ['XS', 'S', 'M', 'L', 'XL'] },
  { id: 54, name: 'Siri Studio Bespoke / Ready-to-Wear', category: 'Clothing', clothingType: 'Bespoke', price: 2500, priceLabel: 'KSh 2,500+', currency: 'KSh', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85', color: '#bdaea0', badge: 'Siri Studio', variants: ['Made to order', 'XS', 'S', 'M', 'L', 'XL'] },
  { id: 55, name: "Ikojn Women's Wear", category: 'Clothing', clothingType: 'Designer', price: 1500, priceLabel: 'KSh 1,500+', currency: 'KSh', image: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=900&q=85', color: '#c8b69d', badge: 'Ikojn', variants: ['XS', 'S', 'M', 'L', 'XL'] },
  { id: 56, name: 'Obsidian Handwoven Viondo Bag', category: 'Clothing', clothingType: 'Accessories', price: 5000, priceLabel: 'KSh 5,000+', currency: 'KSh', image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85', color: '#b8aa96', badge: 'Handwoven', variants: ['Standard'] },
  { id: 57, name: 'Ohana Swimwear', category: 'Clothing', clothingType: 'Swimwear', price: 2500, priceLabel: 'KSh 2,500+', currency: 'KSh', image: 'https://images.unsplash.com/photo-1566206091558-7f218b696731?auto=format&fit=crop&w=900&q=85', color: '#b7c8c2', badge: 'Ohana', variants: ['XS', 'S', 'M', 'L', 'XL'] },
  { id: 58, name: 'Rynah by Rynah Custom Wedding Gown', category: 'Clothing', clothingType: 'Bridal', price: 60000, priceLabel: 'KSh 60,000+', currency: 'KSh', image: 'https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=900&q=85', color: '#dedbd1', badge: 'Custom', variants: ['Made to measure'] },
  { id: 13, name: 'The Art of Simple Living', category: 'Books', price: 32, image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=85', color: '#d9d0c0', variants: ['Hardcover', 'Paperback'] },
  { id: 14, name: 'A Field Guide to Form', category: 'Books', price: 38, image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=85', color: '#d6d3ca', variants: ['Hardcover', 'Paperback'] },
  { id: 15, name: 'Collected Essays, Vol. 01', category: 'Books', price: 26, image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=900&q=85', color: '#c8c1b5', variants: ['Hardcover', 'Paperback'] },
  { id: 16, name: 'No. 01 — Cedar & Fig', category: 'Perfume', price: 128, variantPrices: { '50 ml': 128, '100 ml': 178 }, image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=85', color: '#dfd6c6', badge: 'New', variants: ['50 ml', '100 ml'] },
  { id: 17, name: 'No. 04 — After Rain', category: 'Perfume', price: 128, variantPrices: { '50 ml': 128, '100 ml': 178 }, image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85', color: '#d4ddd4', variants: ['50 ml', '100 ml'] },
  { id: 18, name: 'No. 07 — Soft Amber', category: 'Perfume', price: 138, variantPrices: { '50 ml': 138, '100 ml': 188 }, image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=85', color: '#decfb8', variants: ['50 ml', '100 ml'] },
]

const departments = [
  { name: 'Shoes', description: 'Made for every day', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85' },
  { name: 'Clothing', description: 'Easy layers, lasting form', image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=85' },
  { name: 'Books', description: 'Ideas worth keeping', image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=85' },
  { name: 'Perfume', description: 'Scent for your own pace', image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=85' },
]

function formatPrice(product, price) {
  if (product.currency === 'KSh') return `KSh ${price.toLocaleString()}`
  return `$${price.toLocaleString()}`
}

function formatCartSubtotal(items) {
  const kshSubtotal = items.filter((item) => item.currency === 'KSh').reduce((sum, item) => sum + item.price * item.qty, 0)
  const dollarSubtotal = items.filter((item) => item.currency !== 'KSh').reduce((sum, item) => sum + item.price * item.qty, 0)
  if (kshSubtotal && dollarSubtotal) return `KSh ${kshSubtotal.toLocaleString()} · $${dollarSubtotal.toLocaleString()}`
  if (kshSubtotal) return `KSh ${kshSubtotal.toLocaleString()}`
  return `$${dollarSubtotal.toLocaleString()}`
}

const companySections = {
  'Our story': {
    eyebrow: 'THE NORTHERNSTORE STORY',
    title: 'Rooted in everyday Kenyan style',
    intro: 'Northernstore brings considered fashion and everyday essentials together in one accessible collection.',
    items: [
      ['Local and global', 'We celebrate Kenyan makers alongside established international styles.'],
      ['Real-world value', 'From Gikomba finds to bespoke occasion wear, our collection spans every budget.'],
      ['Made for living', 'We choose pieces for honest materials, useful details, enduring silhouettes, and personal expression.']
    ]
  },
  Journal: {
    eyebrow: 'NORTHERNSTORE JOURNAL',
    title: 'Notes on style, craft, and value',
    intro: 'Practical guides and stories to help you shop confidently and dress with intention.',
    items: [
      ['How to choose quality Mitumba', 'Check seams, zips, fabric weight, and labels. Wash new second-hand pieces before wearing.'],
      ['Kenyan streetwear to watch', 'Discover local tees, hoodies, swimwear, and made-to-measure pieces from independent studios.'],
      ['Styling Maasai and traditional wear', 'Pair a Maasai shuka with modern denim or use a Gomesi and Dirac for meaningful occasions.'],
      ['Sneaker care and authentication', 'Clean shoes promptly, store them dry, compare labels and stitching, and buy from trusted retailers.']
    ]
  },
  Trade: {
    eyebrow: 'NORTHERNSTORE TRADE',
    title: 'Wholesale and partnership enquiries',
    intro: 'We support retailers, boutiques, event planners, and organizations sourcing clothing, footwear, and accessories.',
    items: [
      ['Wholesale', 'Enquire about Mitumba bales, multi-packs, formalwear, and bulk footwear.'],
      ['Retail partnerships', 'Work with Northernstore through consignment, curated collections, and local brand collaborations.'],
      ['Corporate and event orders', 'Request coordinated uniforms, staff gifts, occasion wear, wedding outfits, or branded purchases.'],
      ['Vendor onboarding', 'Independent designers and makers can submit collections, size ranges, minimum orders, and lead times.']
    ]
  }
}

export function App() {
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [wish, setWish] = useState([])
  const [selectedVariants, setSelectedVariants] = useState({})
  const [companyPanel, setCompanyPanel] = useState(null)
  const [justAdded, setJustAdded] = useState(null)
  const [accountOpen, setAccountOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [accountMode, setAccountMode] = useState('signIn')
  const [accountUser, setAccountUser] = useState(null)
  const [accountEmail, setAccountEmail] = useState('')
  const [accountPassword, setAccountPassword] = useState('')
  const [accountName, setAccountName] = useState('')
  const [accountMessage, setAccountMessage] = useState('')
  const [accountBusy, setAccountBusy] = useState(false)
  const [orders, setOrders] = useState([])
  const [checkoutForm, setCheckoutForm] = useState({ name: '', phone: '', address: '', town: '' })
  const [checkoutError, setCheckoutError] = useState('')
  const [checkoutBusy, setCheckoutBusy] = useState(false)
  const [orderConfirmation, setOrderConfirmation] = useState(null)
  const [reviews, setReviews] = useState([
    { name: 'Amina W.', rating: 5, text: 'The quality exceeded my expectations, and delivery was prompt.' },
    { name: 'Brian M.', rating: 5, text: 'Great selection of local fashion and easy checkout.' },
    { name: 'Njeri K.', rating: 4, text: 'I found exactly what I needed for my event. Excellent fit and finish.' }
  ])
  const [reviewName, setReviewName] = useState('')
  const [reviewRating, setReviewRating] = useState(5)
  const [reviewText, setReviewText] = useState('')

  useEffect(() => {
    if (!supabase) return undefined
    supabase.auth.getSession().then(({ data }) => setAccountUser(data.session?.user ?? null))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setAccountUser(session?.user ?? null)
      setAccountEmail(session?.user?.email ?? '')
      if (!session?.user) setOrders([])
    })
    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!supabase || !accountUser) return
    supabase.from('orders')
      .select('id, created_at, status, payment_status, amount_ksh')
      .order('created_at', { ascending: false })
      .limit(10)
      .then(({ data, error }) => {
        if (error) setAccountMessage(`Could not load your orders: ${error.message}`)
        else setOrders(data || [])
      })
  }, [accountUser])

  const filtered = useMemo(() => products.filter((p) =>
    (category === 'All' || p.category === category) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  ), [category, search])

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)

  function addToCart(product, variant) {
    const cartKey = `${product.id}:${variant || 'default'}`
    const price = product.variantPrices?.[variant] ?? product.price
    setCart((items) => {
      const found = items.find((item) => item.cartKey === cartKey)
      return found
        ? items.map((item) => item.cartKey === cartKey ? { ...item, qty: item.qty + 1 } : item)
        : [...items, { ...product, price, variant, cartKey, qty: 1 }]
    })
    setJustAdded(product.id)
    setCartOpen(true)
    window.setTimeout(() => setJustAdded(null), 1600)
  }

  function changeQty(cartKey, delta) {
    setCart((items) => items.map((item) =>
      item.cartKey === cartKey ? { ...item, qty: Math.max(1, item.qty + delta) } : item
    ))
  }

  function chooseCategory(nextCategory) {
    setCategory(nextCategory)
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })
  }

  async function submitAccount(event) {
    event.preventDefault()
    setAccountMessage('')
    if (!supabase) {
      setAccountMessage('Account services are not configured. Follow CHECKOUT_SETUP.md to connect Supabase.')
      return
    }

    setAccountBusy(true)
    try {
      if (accountMode === 'signUp') {
        const { data, error } = await supabase.auth.signUp({
          email: accountEmail.trim(),
          password: accountPassword,
          options: { data: { full_name: accountName.trim() } }
        })
        if (error) throw error
        setAccountUser(data.user)
        if (!data.session) {
          setAccountMessage('Account created. Check your email to confirm your address, then sign in.')
        } else {
          setAccountUser(data.session.user)
          setAccountMessage('Your account is ready.')
          if (cart.length > 0) {
            setAccountOpen(false)
            setCheckoutOpen(true)
          }
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: accountEmail.trim(),
          password: accountPassword
        })
        if (error) throw error
        setAccountUser(data.user)
        setAccountMessage('Signed in successfully.')
        if (cart.length > 0) {
          setAccountOpen(false)
          setCheckoutOpen(true)
        }
      }
      setAccountPassword('')
    } catch (error) {
      setAccountMessage(error.message || 'Could not complete account request.')
    } finally {
      setAccountBusy(false)
    }
  }

  function startCheckout() {
    setCheckoutError('')
    if (!supabase) {
      setCheckoutError('Checkout is not configured yet. Follow CHECKOUT_SETUP.md to connect Supabase and M-Pesa.')
      return
    }
    if (!accountUser) {
      setCartOpen(false)
      setAccountMode('signIn')
      setAccountMessage('Sign in or create an account to continue to checkout.')
      setAccountOpen(true)
      return
    }
    if (cart.some((item) => item.currency !== 'KSh')) {
      setCheckoutError('M-Pesa checkout currently supports KSh products only. Remove USD-priced items to continue.')
      return
    }
    setCheckoutForm((values) => ({
      ...values,
      name: values.name || accountUser.user_metadata?.full_name || ''
    }))
    setCartOpen(false)
    setCheckoutOpen(true)
  }

  async function submitCheckout(event) {
    event.preventDefault()
    setCheckoutError('')
    if (!supabase || !accountUser) {
      setCheckoutError('Your account session is unavailable. Sign in again and retry.')
      return
    }

    setCheckoutBusy(true)
    try {
      const { data, error } = await supabase.functions.invoke('initiate-mpesa-payment', {
        body: {
          items: cart.map((item) => ({
            productId: item.id,
            quantity: item.qty,
            variant: item.variant || null
          })),
          delivery: checkoutForm
        }
      })
      if (error) throw new Error(data?.error || error.message)
      if (data?.error) throw new Error(data.error)
      setOrderConfirmation(data)
      setOrders((current) => [{
        id: data.orderId,
        created_at: new Date().toISOString(),
        status: 'pending_payment',
        payment_status: 'pending',
        amount_ksh: data.amountKsh
      }, ...current])
      setCart([])
      setCheckoutOpen(false)
      setCheckoutForm({ name: '', phone: '', address: '', town: '' })
    } catch (error) {
      setCheckoutError(error.message || 'Could not start M-Pesa checkout. Please try again.')
    } finally {
      setCheckoutBusy(false)
    }
  }

  return (
    <>
      <div className="announcement">Complimentary delivery on orders over $150</div>
      <header>
        <button className="icon-button menu-button" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu /></button>
        <nav className="desktop-nav" aria-label="Main navigation">
          {departments.map((department) => (
            <button key={department.name} onClick={() => chooseCategory(department.name)}>{department.name}</button>
          ))}
        </nav>
        <button className="brand" onClick={() => { setCategory('All'); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
          <span>NORTHERN</span><span className="brand-accent">STORE</span>
        </button>
        <div className="header-actions">
          <button className="icon-button" onClick={() => setSearchOpen(!searchOpen)} aria-label="Search"><Search /></button>
          <button className="icon-button desktop-user" onClick={() => { setAccountMessage(''); setAccountOpen(true) }} aria-label="Account"><User /></button>
          <button className="icon-button bag-button" onClick={() => setCartOpen(true)} aria-label="Shopping bag">
            <ShoppingBag />
            {cartCount > 0 && <span>{cartCount}</span>}
          </button>
        </div>
      </header>

      {searchOpen && (
        <div className="search-bar">
          <Search size={18} />
          <input autoFocus value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search the collection" />
          <button onClick={() => { setSearch(''); setSearchOpen(false) }}><X size={18} /></button>
        </div>
      )}

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">THE NORTHERNSTORE EDIT · 2026</p>
            <h1>Good things<br />for every day.</h1>
            <p className="hero-text">Discover shoes, clothing, books, fragrance, and home pieces selected for thoughtful design and everyday use.</p>
            <button className="primary-button" onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}>
              Explore the collection <ArrowRight size={17} />
            </button>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=90" alt="Warm modern living room" />
            <div className="hero-label">
              <span>01</span>
              <div><strong>New season</strong><small>Quiet forms, natural tones</small></div>
            </div>
          </div>
        </section>

        <section className="departments" aria-label="Shop departments">
          <div className="department-heading">
            <p className="eyebrow">FIND YOUR NEXT FAVORITE</p>
            <h2>Shop by department</h2>
          </div>
          <div className="department-grid">
            {departments.map((department, index) => (
              <button className="department-card" key={department.name} onClick={() => chooseCategory(department.name)}>
                <img src={department.image} alt="" />
                <span className="department-index">0{index + 1}</span>
                <span className="department-copy"><strong>{department.name}</strong><small>{department.description}</small></span>
                <span className="department-arrow"><ArrowRight size={17} /></span>
              </button>
            ))}
          </div>
        </section>

        <section className="collection" id="collection">
          <div className="section-heading">
            <div>
              <p className="eyebrow">CURATED EDITS</p>
              <h2>New arrivals</h2>
            </div>
            <div className="filters" role="group" aria-label="Filter products">
              {['All', 'Shoes', 'Clothing', 'Books', 'Perfume', 'Furniture', 'Lighting', 'Objects'].map((item) => (
                <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>
              ))}
            </div>
          </div>

          <div className="product-grid">
            {filtered.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image" style={{ background: product.color }}>
                  {product.badge && <span className="badge">{product.badge}</span>}
                  <button
                    className={`heart ${wish.includes(product.id) ? 'active' : ''}`}
                    onClick={() => setWish((ids) => ids.includes(product.id) ? ids.filter((id) => id !== product.id) : [...ids, product.id])}
                    aria-label="Add to favorites"
                  ><Heart size={18} fill={wish.includes(product.id) ? 'currentColor' : 'none'} /></button>
                  <img src={product.image} alt={product.name} />
                  <button className="quick-add" onClick={() => addToCart(product, selectedVariants[product.id] || product.variants?.[0])}>
                    {justAdded === product.id ? 'Added to bag' : 'Add to bag'} <Plus size={16} />
                  </button>
                </div>
                <div className="product-info">
                  <div>
                    <p>{product.category}{product.shoeType ? ` · ${product.shoeType}` : product.clothingType ? ` · ${product.clothingType}` : product.furnitureType ? ` · ${product.furnitureType}` : ''}</p>
                    <h3>{product.name}</h3>
                    {product.variants && (
                      <label className="variant-picker">
                        <span>{product.category === 'Shoes' ? 'Size' : product.category === 'Clothing' ? 'Select size' : product.category === 'Books' ? 'Format' : 'Size'}</span>
                        <select
                          aria-label={`${product.name} ${product.category === 'Books' ? 'format' : 'size'}`}
                          value={selectedVariants[product.id] || product.variants[0]}
                          onChange={(event) => setSelectedVariants((values) => ({ ...values, [product.id]: event.target.value }))}
                        >
                          {product.variants.map((variant) => <option key={variant}>{variant}</option>)}
                        </select>
                      </label>
                    )}
                  </div>
                  <strong>{product.priceLabel || formatPrice(product, product.variantPrices?.[selectedVariants[product.id] || product.variants?.[0]] ?? product.price)}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="story">
          <div className="story-image">
            <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85" alt="Interior with sculptural furniture" />
          </div>
          <div className="story-copy">
            <p className="eyebrow">THE NORTHERNSTORE APPROACH</p>
            <h2>Design with intention.<br />Live with ease.</h2>
            <p>We work with independent makers and established studios to bring together pieces defined by honest materials, useful details, and enduring silhouettes.</p>
            <div className="story-actions">
              <button className="text-button" onClick={() => setCompanyPanel('Our story')}>Discover our story <ArrowRight size={17} /></button>
              <button className="text-button" onClick={() => setCompanyPanel('Journal')}>Read the journal <ArrowRight size={17} /></button>
            </div>
          </div>
        </section>

        <section className="reviews" id="reviews">
          <div className="reviews-heading">
            <div>
              <p className="eyebrow">CUSTOMER NOTES</p>
              <h2>Reviews</h2>
            </div>
            <div className="review-average" aria-label="4.7 out of 5 stars">
              <strong>4.7</strong>
              <span>★★★★★</span>
              <small>Based on customer reviews</small>
            </div>
          </div>
          <div className="review-grid">
            {reviews.map((review, index) => (
              <article className="review-card" key={`${review.name}-${index}`}>
                <div className="review-stars" aria-label={`${review.rating} out of 5 stars`}>{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</div>
                <p>{review.text}</p>
                <strong>{review.name}</strong>
              </article>
            ))}
          </div>
          <form className="review-form" onSubmit={(event) => {
            event.preventDefault()
            if (!reviewName.trim() || !reviewText.trim()) return
            setReviews((current) => [{ name: reviewName.trim(), rating: reviewRating, text: reviewText.trim() }, ...current])
            setReviewName('')
            setReviewRating(5)
            setReviewText('')
          }}>
            <h3>Share your experience</h3>
            <div className="review-form-row">
              <input
                value={reviewName}
                onChange={(event) => setReviewName(event.target.value)}
                placeholder="Your name"
                required
                aria-label="Your name"
              />
              <label>
                Rating
                <select value={reviewRating} onChange={(event) => setReviewRating(Number(event.target.value))} aria-label="Rating">
                  {[5, 4, 3, 2, 1].map((rating) => <option key={rating} value={rating}>{rating} stars</option>)}
                </select>
              </label>
            </div>
            <textarea
              value={reviewText}
              onChange={(event) => setReviewText(event.target.value)}
              placeholder="Write your review"
              required
              aria-label="Your review"
            />
            <button type="submit" className="primary-button">Submit review <ArrowRight size={17} /></button>
          </form>
        </section>
      </main>

      <footer>
        <div className="footer-brand"><span>NORTHERN</span><span>STORE</span></div>
        <div className="footer-links">
          <div><strong>Shop</strong>{['Shoes', 'Clothing', 'Books', 'Perfume'].map((item) => <button key={item} onClick={() => chooseCategory(item)}>{item}</button>)}</div>
          <div><strong>Company</strong>{Object.keys(companySections).map((item) => <button key={item} onClick={() => setCompanyPanel(item)}>{item}</button>)}</div>
          <div><strong>Support</strong><a>Delivery</a><a>Returns</a><a>Contact</a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 NORTHERNSTORE</span><span>Privacy · Terms</span></div>
      </footer>

      {menuOpen && (
        <div className="overlay" onClick={() => setMenuOpen(false)}>
          <aside className="menu-panel" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setMenuOpen(false)}><X /></button>
            <div className="footer-brand"><span>NORTHERN</span><span>STORE</span></div>
            {['Shoes', 'Clothing', 'Books', 'Perfume', 'Furniture', 'Lighting', 'Objects', 'New arrivals'].map((item) => <button key={item} onClick={() => { setCategory(item === 'New arrivals' ? 'All' : item); setMenuOpen(false); document.getElementById('collection')?.scrollIntoView() }}>{item}<ArrowRight /></button>)}
            <button onClick={() => { setMenuOpen(false); setAccountMessage(''); setAccountOpen(true) }}>My account<User /></button>
          </aside>
        </div>
      )}

      {cartOpen && (
        <div className="overlay" onClick={() => setCartOpen(false)}>
          <aside className="cart-panel" onClick={(e) => e.stopPropagation()}>
            <div className="cart-heading"><h2>Your bag <span>{cartCount}</span></h2><button onClick={() => setCartOpen(false)}><X /></button></div>
            <div className="cart-items">
              {cart.length === 0 ? (
                <div className="empty-cart"><ShoppingBag /><h3>Your bag is empty</h3><p>Discover considered pieces for your space.</p><button className="primary-button" onClick={() => setCartOpen(false)}>Continue shopping</button></div>
              ) : cart.map((item) => (
                <div className="cart-item" key={item.cartKey}>
                  <img src={item.image} alt={item.name} />
                  <div className="cart-item-copy">
                    <div><h3>{item.name}</h3><button onClick={() => setCart((items) => items.filter((p) => p.cartKey !== item.cartKey))}><Trash2 size={15} /></button></div>
                    <p>{formatPrice(item, item.price)}</p>
                    {item.variant && <p className="cart-variant">{item.category === 'Books' ? 'Format' : 'Size'}: {item.variant}</p>}
                    <div className="qty">
                      <button onClick={() => changeQty(item.cartKey, -1)}><Minus size={13} /></button>
                      <span>{item.qty}</span>
                      <button onClick={() => changeQty(item.cartKey, 1)}><Plus size={13} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {cart.length > 0 && (
              <div className="cart-summary">
                <div><span>Subtotal</span><strong>{formatCartSubtotal(cart)}</strong></div>
                <p>Taxes and delivery calculated at checkout.</p>
                {checkoutError && <p className="form-message error" role="alert">{checkoutError}</p>}
                <button className="checkout-button" onClick={startCheckout}>Secure checkout <ArrowRight size={17} /></button>
              </div>
            )}

          </aside>
        </div>
      )}

      {companyPanel && (
        <div className="overlay" onClick={() => setCompanyPanel(null)}>
          <aside className="company-panel" role="dialog" aria-modal="true" aria-label={companyPanel} onClick={(event) => event.stopPropagation()}>
            <div className="company-panel-heading">
              <div>
                <p className="eyebrow">{companySections[companyPanel].eyebrow}</p>
                <h2>{companySections[companyPanel].title}</h2>
              </div>
              <button onClick={() => setCompanyPanel(null)} aria-label={`Close ${companyPanel}`}><X /></button>
            </div>
            <p className="company-intro">{companySections[companyPanel].intro}</p>
            <div className="company-items">
              {companySections[companyPanel].items.map(([title, copy]) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
            {companyPanel === 'Trade' && <button className="primary-button">Contact trade team <ArrowRight size={17} /></button>}
          </aside>
        </div>
      )}

      {accountOpen && (
        <div className="overlay" onClick={() => setAccountOpen(false)}>
          <aside className="company-panel" role="dialog" aria-modal="true" aria-label="Customer account" onClick={(event) => event.stopPropagation()}>
            <div className="company-panel-heading">
              <div>
                <p className="eyebrow">NORTHERNSTORE ACCOUNT</p>
                <h2>{accountUser ? 'Welcome back' : accountMode === 'signUp' ? 'Create your account' : 'Sign in'}</h2>
              </div>
              <button onClick={() => setAccountOpen(false)} aria-label="Close account"><X /></button>
            </div>
            {accountUser ? (
              <>
                <p className="company-intro">Signed in as {accountUser.email}</p>
                <div className="account-orders">
                  <h3>Your recent orders</h3>
                  {orders.length ? orders.map((order) => (
                    <article key={order.id}>
                      <strong>KSh {Number(order.amount_ksh).toLocaleString()}</strong>
                      <span>{order.status.replace('_', ' ')} · payment {order.payment_status}</span>
                      <small>Order {order.id.slice(0, 8).toUpperCase()}</small>
                    </article>
                  )) : <p>No orders yet.</p>}
                </div>
                <button className="primary-button" onClick={async () => {
                  const { error } = await supabase.auth.signOut()
                  if (error) setAccountMessage(`Could not sign out: ${error.message}`)
                  else setAccountMessage('You have signed out.')
                }}>Sign out</button>
              </>
            ) : (
              <>
                <div className="account-tabs" role="group" aria-label="Account action">
                  <button className={accountMode === 'signIn' ? 'active' : ''} onClick={() => { setAccountMode('signIn'); setAccountMessage('') }}>Sign in</button>
                  <button className={accountMode === 'signUp' ? 'active' : ''} onClick={() => { setAccountMode('signUp'); setAccountMessage('') }}>Create account</button>
                </div>
                <form className="account-form" onSubmit={submitAccount}>
                  {accountMode === 'signUp' && <label>Full name<input autoComplete="name" value={accountName} onChange={(event) => setAccountName(event.target.value)} required minLength={2} /></label>}
                  <label>Email<input type="email" autoComplete="email" value={accountEmail} onChange={(event) => setAccountEmail(event.target.value)} required /></label>
                  <label>Password<input type="password" autoComplete={accountMode === 'signUp' ? 'new-password' : 'current-password'} value={accountPassword} onChange={(event) => setAccountPassword(event.target.value)} required minLength={8} /></label>
                  {accountMessage && <p className="form-message" role="status">{accountMessage}</p>}
                  {!supabase && <p className="form-message">Connect Supabase using `.env` before enabling accounts.</p>}
                  <button className="primary-button" type="submit" disabled={accountBusy}>{accountBusy ? 'Please wait…' : accountMode === 'signUp' ? 'Create account' : 'Sign in'} <ArrowRight size={17} /></button>
                </form>
              </>
            )}
            {accountUser && accountMessage && <p className="form-message" role="status">{accountMessage}</p>}
          </aside>
        </div>
      )}

      {checkoutOpen && (
        <div className="overlay" onClick={() => !checkoutBusy && setCheckoutOpen(false)}>
          <aside className="company-panel checkout-panel" role="dialog" aria-modal="true" aria-label="M-Pesa checkout" onClick={(event) => event.stopPropagation()}>
            <div className="company-panel-heading">
              <div>
                <p className="eyebrow">SECURE CHECKOUT · M-PESA</p>
                <h2>Delivery details</h2>
              </div>
              <button onClick={() => setCheckoutOpen(false)} aria-label="Close checkout" disabled={checkoutBusy}><X /></button>
            </div>
            <div className="checkout-items">
              {cart.map((item) => <p key={item.cartKey}><span>{item.qty} × {item.name}{item.variant ? ` · ${item.variant}` : ''}</span><strong>{formatPrice(item, item.price * item.qty)}</strong></p>)}
              <p className="checkout-total"><span>Total</span><strong>{formatCartSubtotal(cart)}</strong></p>
            </div>
            <form className="account-form" onSubmit={submitCheckout}>
              <label>Full name<input autoComplete="name" value={checkoutForm.name} onChange={(event) => setCheckoutForm((form) => ({ ...form, name: event.target.value }))} required minLength={2} /></label>
              <label>M-Pesa phone<input type="tel" autoComplete="tel" placeholder="07XX XXX XXX" value={checkoutForm.phone} onChange={(event) => setCheckoutForm((form) => ({ ...form, phone: event.target.value }))} required /></label>
              <label>Delivery address<input autoComplete="street-address" value={checkoutForm.address} onChange={(event) => setCheckoutForm((form) => ({ ...form, address: event.target.value }))} required minLength={5} /></label>
              <label>Town / city<input autoComplete="address-level2" value={checkoutForm.town} onChange={(event) => setCheckoutForm((form) => ({ ...form, town: event.target.value }))} required minLength={2} /></label>
              {checkoutError && <p className="form-message error" role="alert">{checkoutError}</p>}
              <p className="checkout-disclaimer">We’ll send an M-Pesa payment prompt to your phone. The order is confirmed only after Safaricom verifies payment.</p>
              <button className="primary-button" type="submit" disabled={checkoutBusy}>{checkoutBusy ? 'Starting M-Pesa…' : 'Place order & pay'} <ArrowRight size={17} /></button>
            </form>
          </aside>
        </div>
      )}

      {orderConfirmation && (
        <div className="overlay" onClick={() => setOrderConfirmation(null)}>
          <section className="order-confirmation" role="dialog" aria-modal="true" aria-label="Order placed" onClick={(event) => event.stopPropagation()}>
            <button className="order-confirmation-close" onClick={() => setOrderConfirmation(null)} aria-label="Close order confirmation"><X /></button>
            <p className="eyebrow">ORDER RECEIVED</p>
            <h2>Approve payment on your phone</h2>
            <p>{orderConfirmation.message}</p>
            <p>Order <strong>{orderConfirmation.orderId}</strong> · KSh {Number(orderConfirmation.amountKsh).toLocaleString()}</p>
            <p className="checkout-disclaimer">Your order will move to processing after Safaricom confirms the M-Pesa payment.</p>
            <button className="primary-button" onClick={() => { setOrderConfirmation(null); setAccountOpen(true) }}>View my account</button>
          </section>
        </div>
      )}
    </>
  )
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)

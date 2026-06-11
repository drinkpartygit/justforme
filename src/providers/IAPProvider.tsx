"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Device } from '@capacitor/device';

export enum Products {
	THEME_PACK = "theme_pack",
}

const PRODUCT_METADATA: Record<Products, { title: string; description: string }> = {
	[Products.THEME_PACK]: {
		title: "Bondito Premium Upgrade",
		description: "Unlock all themes, punishments, and future packs permanently.",
	},
};

interface Product {
	id: string;
	title: string;
	description: string;
	price: string;
	canPurchase: boolean;
	state?: string;
}

interface IAPContextType {
	hasThemePack?: boolean;
	products: Product[];
	purchase: (productId: Products) => void;
	refresh: () => void;
	restorePurchases: () => void;
	toggleThemePack: () => void;
	iapIsReady: boolean;
	platform: CdvPurchase.Platform | undefined;
}

const IAPContext = createContext<IAPContextType>({
	products: [],
	purchase: () => { },
	refresh: () => { },
	restorePurchases: () => { },
	toggleThemePack: () => { },
	iapIsReady: false,
	platform: undefined,
	hasThemePack: false, 
});

export const useIAP = () => useContext(IAPContext);
const productIds = Object.values(Products);

export const IAPProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const [products, setProducts] = useState<Product[]>([]);
	const [iapIsReady, setIapIsReady] = useState(false);
	const [platform, setPlatform] = useState<CdvPurchase.Platform | undefined>(undefined);
	const [hasThemePack, setHasThemePack] = useState(false); 

	function updateProducts() {
		const store = window?.CdvPurchase?.store;
		if (!store) return;

		const updatedProducts = productIds.map((id) => {
			const p = store.get(id, platform);
			const metadata = PRODUCT_METADATA[id as Products];
			if (!p) return { id, title: metadata?.title || "", description: metadata?.description || "", price: "", canPurchase: false };

			const tx = store.findInLocalReceipts(p);

			if (id === Products.THEME_PACK && store.owned(id)) {
				setHasThemePack(true);
			}

			return {
				id,
				title: p.title,
				description: p.description,
				price: p.pricing?.price || "",
				canPurchase: p.canPurchase,
				state: tx?.state,
			};
		});
		setProducts(updatedProducts);
	}

	function updatePurchases(transaction: CdvPurchase.Transaction) {
		const store = window?.CdvPurchase?.store;
		if (!store) return;

		transaction.products.forEach(product => {
			if (product.id === Products.THEME_PACK && store.owned(product.id)) {
				setHasThemePack(true);
			}
		});
	}

	function restorePurchases() {
		const store = window?.CdvPurchase?.store;
		if (!store) return;
		store.restorePurchases();
	}


	const purchaseListener = () => {
		const store = CdvPurchase?.store;
		if (!store) return;

		store.when()
			.approved((transaction) => transaction.verify())
			.verified((transaction) => transaction.finish())
			.finished((transaction) => updatePurchases(transaction))
	}


	useEffect(() => {
		if (typeof window === "undefined" || !window.CdvPurchase) return;

		Device.getInfo().then(info => {
			if (info.platform === "ios") {
				setPlatform(CdvPurchase.Platform.APPLE_APPSTORE);
			}
			else if (info.platform === "android") {
				setPlatform(CdvPurchase.Platform.GOOGLE_PLAY);
			}
			else {
				setPlatform(CdvPurchase.Platform.TEST);
			}
		});
	}, []);

	useEffect(() => {
		if (typeof window === "undefined" || !platform) return;

		document.addEventListener("deviceready", () => {
			const store = window?.CdvPurchase?.store;
			if (!store) return;

			productIds.forEach((id) => {
				store.register({
					id,
					type: CdvPurchase?.ProductType.NON_CONSUMABLE,
					platform: platform,
				})
			});

			store.when().productUpdated(updateProducts);

			store.error((err: unknown) => console.error("Store error:", JSON.stringify(err)));
			store.initialize([platform])
				.then(() => {
					purchaseListener();
					restorePurchases();
					setIapIsReady(true)
				});
		});
	}, [platform]);

	const purchase = (productId: Products) => {
		const store = window?.CdvPurchase?.store;
		if (store) {
			const product = store.get(productId, platform);
			if (product && product.canPurchase) {
				product.getOffer()?.order();
			}
		}
	};

	const refresh = () => {
		const store = window?.CdvPurchase?.store;
		if (store) store.update();
	};

	const toggleThemePack = () => {
		setHasThemePack((prev => !prev));
	}

	return (
		<IAPContext.Provider value={{
			products,
			purchase,
			refresh,
			restorePurchases,
			toggleThemePack,
			iapIsReady,
			platform,
			hasThemePack
		}}>
			{children}
		</IAPContext.Provider>
	);
};

import { useMemo, useState } from 'react';
import { MENU_ITEMS, type MenuItem } from './data/cafeData';
import type { CartEntry } from './utils/cafeLogic';
import { SiteHeader } from './components/SiteHeader';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { StoryAndCraftSection } from './components/StoryAndCraftSection';
import { GallerySection } from './components/GallerySection';
import { VisitAndHoursSection } from './components/VisitAndHoursSection';
import { SiteFooter } from './components/SiteFooter';
import { ReservationModal } from './components/ReservationModal';
import { PickupOrderDrawer } from './components/PickupOrderDrawer';

export default function App() {
  const [cartQuantities, setCartQuantities] = useState<Record<string, number>>({});
  const [reservationOpen, setReservationOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const handleAddItem = (item: MenuItem) => {
    setCartQuantities((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] ?? 0) + 1,
    }));
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setCartQuantities((prev) => {
      const nextQty = (prev[itemId] ?? 0) + delta;
      if (nextQty <= 0) {
        const { [itemId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [itemId]: nextQty };
    });
  };

  const handleRemoveItem = (itemId: string) => {
    setCartQuantities((prev) => {
      const { [itemId]: _, ...rest } = prev;
      return rest;
    });
  };

  const handleClearCart = () => {
    setCartQuantities({});
  };

  const cartEntries: CartEntry[] = useMemo(() => {
    return MENU_ITEMS.filter((item) => (cartQuantities[item.id] ?? 0) > 0).map((item) => ({
      item,
      quantity: cartQuantities[item.id],
    }));
  }, [cartQuantities]);

  const totalCartItems = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartEntries],
  );

  return (
    <div className="min-h-screen bg-[#F5F5F2] text-[#141716]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:right-4 focus:z-50 focus:bg-[#193B2F] focus:px-4 focus:py-2 focus:text-sm focus:text-[#F5F5F2]"
      >
        رفتن به محتوای اصلی
      </a>

      <SiteHeader onOpenReservation={() => setReservationOpen(true)} />

      <main id="main-content">
        <HeroSection onOpenReservation={() => setReservationOpen(true)} />

        <MenuSection
          cartQuantities={cartQuantities}
          totalCartItems={totalCartItems}
          onAddItem={handleAddItem}
          onUpdateQuantity={handleUpdateQuantity}
          onOpenCart={() => setCartOpen(true)}
        />

        <StoryAndCraftSection />

        <GallerySection />

        <VisitAndHoursSection onOpenReservation={() => setReservationOpen(true)} />
      </main>

      <SiteFooter onOpenReservation={() => setReservationOpen(true)} />

      <ReservationModal
        isOpen={reservationOpen}
        onClose={() => setReservationOpen(false)}
      />

      <PickupOrderDrawer
        isOpen={cartOpen}
        entries={cartEntries}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}

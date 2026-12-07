import { Drawer } from "../../../components/drawer/Drawer";
import Home from "./homeView/view/Home";
import Footer from "../../../components/footer/Footer";
import NavBar from "../../../components/nav-bar/NavBar";
import { routesLanding, social } from "../../../../utils/routesNavBar";
import { FormProvider } from "react-hook-form";
import useLogicLanding from "../../hook/useLogicLanding";
import Products from "./ProductsView/Products";
import HomeCarousel from "../../components/HomeCarousel";
import useProductsView from "./ProductsView/hooks/useProductsView";
import { ModalPedido } from "../../../components/ModalPedido"; // ajustá el path
import PromoModal from "../../../components/PromoModal";

export default function LandingPage() {
  const {
    handleDrawer,
    handleSubmitCart,
    handleConfirmPedido,
    isOpen,
    isModalPedidoOpen,
    setIsModalPedidoOpen,
    method,
    handleRedirectSocial,
    cart,
    updateQuantity,
    totalCart,
    onDeleteProdCart,
    handleConsult,
    handleConsultCatering,
    handleConsultPrepizzas,
    redirectProducts,
  } = useLogicLanding();

  const productsLogic = useProductsView({ openDrawer: handleDrawer });

  return (
    <div>
      <FormProvider {...method}>
        <NavBar
          openModal={handleDrawer}
          closeModal={handleDrawer}
          isOpen={isOpen}
          handleDrawer={handleDrawer}
          routes={routesLanding}
          routesSocial={social}
          scroll={true}
          handleRedirectSocial={handleRedirectSocial}
          searchTerm={productsLogic.searchTerm}
          setSearchTerm={productsLogic.setSearchTerm}
          handleSearch={productsLogic.handleSearch}
          handleCleanSearch={productsLogic.handleCleanSearch}
        />
        <Home
          redirectProducts={redirectProducts}
          handleConsult={handleConsult}
        />
        <HomeCarousel
          handleConsult={handleConsult}
          handleConsultCatering={handleConsultCatering}
          handleConsultPrepizzas={handleConsultPrepizzas}
          redirectProducts={redirectProducts}
        />
        <Products {...productsLogic} />
        <PromoModal handleConsult={handleConsult} />
        <Footer handleRedirectSocial={handleRedirectSocial} />
        <Drawer
          onSubmit={handleSubmitCart}
          open={isOpen}
          cart={cart}
          updateQuantity={updateQuantity}
          totalCart={totalCart}
          onDeleteProdCart={onDeleteProdCart}
          handleClose={handleDrawer}
        />
        {isModalPedidoOpen && (
          <ModalPedido
            onConfirm={handleConfirmPedido}
            onClose={() => setIsModalPedidoOpen(false)}
          />
        )}
      </FormProvider>
    </div>
  );
}

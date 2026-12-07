import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import customeAlert from "../../../utils/customeAlert";
import useLandingStore from "../store/storeLanding";
import type { RoutesNavBar } from "../../../interfaces/RoutesNavBar";
import { scroller } from "react-scroll";
import type { OrderFormData } from "../../components/ModalPedido";

export default function useLogicLanding() {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalPedidoOpen, setIsModalPedidoOpen] = useState(false);

  const cart = useLandingStore((state) => state.cart);
  const setCart = useLandingStore((state) => state.setCart);

  const whatsappNumber = "5491122883245";

  const consultWhatsapp = (text: string) => {
    const message = encodeURIComponent(text);
    customeAlert({
      title: "Vas a ser redirigido a WhatsApp",
      text: "¿Deseas continuar?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#32B16E",
      cancelButtonColor: "#ef4444",
      confirmButtonText: "Si",
      cancelButtonText: "No",
    }).then((result) => {
      if (result.isConfirmed) {
        window.open(
          `https://wa.me/${whatsappNumber}?text=${message}`,
          "_blank",
        );
      }
    });
  };

  const handleConsult = () =>
    consultWhatsapp(
      "¡Hola! Me gustaría consultar cuál es el plato del día de hoy.",
    );

  const handleConsultCatering = () =>
    consultWhatsapp(
      "¡Hola! Me gustaría consultar por el servicio de catering.",
    );

  const handleConsultPrepizzas = () =>
    consultWhatsapp(
      "¡Hola! Me gustaría consultar el precio por mayor de las prepizzas del César.",
    );

  const method = useForm({
    defaultValues: {
      usuario: "",
      operador: "",
      password: "",
    },
    mode: "onChange",
    reValidateMode: "onChange",
  });

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  function handleDrawer() {
    setIsOpen(!isOpen);
  }

  function handleRedirectSocial(route: RoutesNavBar) {
    customeAlert({
      title: `Serás redirigido a ${route?.text}`,
      text: "¿Estas seguro?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#32B16E",
      cancelButtonColor: "#ef4444",
      confirmButtonText: "Si",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        window.location.replace(route.url);
      }
    });
  }

  function updateQuantity(id: number, delta: number) {
    const updatedCart = cart.map((item) => {
      if (item.id === id) {
        const newQty = (item.cantidad || 1) + delta;
        return { ...item, cantidad: newQty > 0 ? newQty : 1 };
      }
      return item;
    });
    setCart(updatedCart);
  }

  const totalCart = cart.reduce(
    (acc, item) => acc + Number(item.precio) * (item.cantidad || 1),
    0,
  );

  function onDeleteProdCart(id: number) {
    customeAlert({
      title: "¿Desea eliminar el producto del pedido?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#32B16E",
      cancelButtonColor: "#ef4444",
      confirmButtonText: "Si",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        const updatedCart = cart.filter((item) => item.id !== id);
        setCart(updatedCart);
        customeAlert({
          title: "Producto eliminado del pedido",
          icon: "success",
          confirmButtonColor: "#32B16E",
          confirmButtonText: "Aceptar",
        });
      }
    });
  }

  function handleSubmitCart() {
    if (cart.length === 0) return;
    setIsModalPedidoOpen(true);
  }

  function handleConfirmPedido({ nombre, direccion, hora }: OrderFormData) {
    let message = `* Nuevo Pedido - Del Cesar\n`;
    message += `--------------------------\n\n`;
    message += `👤 *Nombre:* ${nombre}\n`;
    message += `📍 *Dirección:* ${direccion}\n`;
    message += `🕐 *Hora de entrega:* ${hora}\n\n`;
    message += `--------------------------\n\n`;

    cart.forEach((item) => {
      const categoriaMostrada =
        item.categoria === "Sanguche de Milanesa" && "Sanguche de Milanesa";
      const subtotal = Number(item.precio) * (item.cantidad || 1);

      message += `-  ${categoriaMostrada ? `*${categoriaMostrada}* (${item.nombre})` : `*${item.nombre}*`} \n`;
      if (item.descripcion) message += `- Descripcion: ${item.descripcion}\n`;
      message += `- Precio unit: $${item.precio}\n`;
      message += `- Cantidad: ${item.cantidad || 1}\n`;
      message += `- Subtotal: *$${subtotal}*\n\n`;
      message += `--------------------------\n`;
    });

    message += `*TOTAL A PAGAR: $${totalCart}*\n\n`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/5491122883245?text=${encodedMessage}`;

    setIsModalPedidoOpen(false);

    customeAlert({
      title: "Vas a ser redirigido a WhatsApp",
      text: "¿Deseas continuar?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#32B16E",
      cancelButtonColor: "#ef4444",
      confirmButtonText: "Si",
      cancelButtonText: "No",
    }).then((result) => {
      if (result.isConfirmed) {
        window.open(whatsappUrl, "_blank");
      }
    });
  }

  function redirectProducts() {
    scroller.scrollTo("intro-1", {
      duration: 800,
      delay: 0,
      smooth: "easeInOutQuart",
      offset: -100,
    });
  }

  return {
    handleSubmitCart,
    handleConfirmPedido,
    handleDrawer,
    isOpen,
    isModalPedidoOpen,
    setIsModalPedidoOpen,
    method,
    handleRedirectSocial,
    customeAlert,
    cart,
    updateQuantity,
    totalCart,
    onDeleteProdCart,
    handleConsult,
    handleConsultCatering,
    handleConsultPrepizzas,
    redirectProducts,
  };
}

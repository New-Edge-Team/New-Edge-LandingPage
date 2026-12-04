"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { promo } from "../data/promo";

const STORAGE_KEY = `promo-seen:${promo.id}`;

export function PromoPopup() {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        if (!promo.enabled) return;
        try {
            if (promo.oncePerSession && sessionStorage.getItem(STORAGE_KEY)) return;
        } catch {
            // sessionStorage bloqueado (modo privado estricto): se muestra igual
        }
        dialogRef.current?.showModal();
    }, []);

    function close() {
        dialogRef.current?.close();
    }

    // Se ejecuta al cerrar con la X, con Escape o haciendo clic fuera
    function handleClose() {
        try {
            sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {
            // sin sessionStorage simplemente no se recuerda
        }
    }

    if (!promo.enabled) return null;

    return (
        <dialog
            ref={dialogRef}
            aria-label={promo.title}
            onClose={handleClose}
            onClick={(e) => {
                // Clic en el fondo oscuro (fuera de la imagen) cierra el popup
                if (e.target === e.currentTarget) close();
            }}
            className="m-auto overflow-visible bg-transparent p-0 backdrop:bg-black/70 backdrop:backdrop-blur-sm"
        >
            <div className="relative w-[min(85vw,calc(80svh*2/3))] md:w-[min(80vw,calc(90svh*2/3))]">
                <div className="relative aspect-[2/3] overflow-hidden rounded-lg shadow-2xl">
                    <Image
                        src={promo.image}
                        alt={promo.alt}
                        fill
                        loading="eager"
                        sizes="(max-width: 767px) 85vw, 640px"
                        className="object-cover"
                    />
                </div>

                {/* Centrada sobre la esquina superior derecha */}
                <button
                    type="button"
                    onClick={close}
                    autoFocus
                    aria-label="Close offer"
                    className="absolute cursor-pointer top-0 right-0 flex translate-x-1/2 -translate-y-1/2 size-11 items-center justify-center rounded-full bg-white text-brand-forest shadow-lg transition-colors hover:bg-brand-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime"
                >
                    <X aria-hidden className="size-6" strokeWidth={2.5} />
                </button>
            </div>
        </dialog>
    );
}
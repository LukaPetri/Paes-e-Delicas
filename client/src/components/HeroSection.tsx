import heroImage from '@assets/generated_images/Bakery_interior_hero_image_c83e9bba.png';

export default function HeroSection() {
  return (
    <div className="relative h-[500px] w-full overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/60" />
      </div>
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <h1 className="font-serif text-5xl font-bold text-white md:text-6xl" data-testid="hero-title">
          Pães e Delícias
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90 md:text-xl" data-testid="hero-subtitle">
          Encomendas personalizadas de panificação e confeitaria. Faça seu pedido com praticidade e receba na loja ou em casa.
        </p>
      </div>
    </div>
  );
}

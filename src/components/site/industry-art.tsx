const illustrations: Record<string, string> = {
  healthcare: "M200 38a122 122 0 1 1 0 244 122 122 0 1 1 0-244ZM200 77a83 83 0 1 1 0 166 83 83 0 1 1 0-166ZM103 160h54l18-35 40 68 20-33h62",
  "real-estate": "m49 219 149-151 151 151-149 65ZM49 219v-58L198 31l151 130v58M99 235v-96l100-89 100 89v96M149 259V115l50-47 50 47v144M199 68v216",
  ecommerce: "M107 80h184v146H107ZM107 80l48-42h90l46 42M107 226l93 51 91-51M200 80v197M107 153l93 38 91-38M151 117h16m65 38h18",
  finance: "M60 251h280M81 242V71m47 166v-42m47 42v-77m47 77v-96m47 96V111m47 126V79M93 211l58-39 38 7 54-65 40 12 50-62m-31 3h31v31",
  "personal-branding": "M200 70a37 37 0 1 1 0 74 37 37 0 1 1 0-74ZM126 220a74 74 0 0 1 148 0Zm-53-5a133 133 0 0 1 48-142m206 142a133 133 0 0 0-48-142M39 244a175 175 0 0 1 55-207m267 207a175 175 0 0 0-55-207",
};

export function IndustryArt({ slug }: { slug: string }) {
  return (
    <svg className="industry-art" viewBox="0 0 400 320" aria-hidden="true" fill="none">
      <path stroke="currentColor" strokeWidth="1.4" d={illustrations[slug]} />
    </svg>
  );
}

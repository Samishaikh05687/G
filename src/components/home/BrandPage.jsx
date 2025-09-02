import React from 'react'

const BrandPage = () => {

    const logos = [
    "https://cdn.wwp-group.com/images/logos/wwp_logos_Audi.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_ABB.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_SkiAustria.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_Porsche.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_WesternUnion.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_Sunrise.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logo_HKR.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_RedBull.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_A1.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_Emirates.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_Generali.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logo_IBU.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_prime-video.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_Liverpool.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_waterdrop.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_NFL.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_FC-Bayern-Munchen.svg",
    "https://cdn.wwp-group.com/images/logos/BOSS_LOGO_black_RGB.svg",
    "https://cdn.wwp-group.com/images/logos/bwin_logo_sw_RGB.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_FCMailand.svg",
    "https://cdn.wwp-group.com/images/logos/MotoGP_Master_Logo_RGB_Black_500pxh_neu.png",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_UBS.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_Volksbank.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_ACM.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_Veltins.svg",
    "https://cdn.wwp-group.com/images/logos/Combination-solid_black.svg",
    "https://cdn.wwp-group.com/images/logos/viessmann_wordmark_cmyk_2_black-rgb.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_Leitner.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_VW.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_TAGHeuer.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_Longines.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_Goesser.svg",
    "https://cdn.wwp-group.com/images/logos/allianz-logo-black-rgb.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_SportHilfe.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_HellyHansen.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_Varta.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_Intersport.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_BMW.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_Fischer.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_Formula-e.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_Schaeffler.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_DAZN.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_DFB.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_EHF.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_Wolfsburg.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_BVB.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_Mediamarkt.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_Vodafone.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_Trilux.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_Milka.svg",
    "https://cdn.wwp-group.com/images/logos/wwp_logos_Rauch.svg",
  ];
  return (
    <section className="py-16 bg-white">
      <div className="max-w-8xl mx-auto px-6">
        <h2 className="text-center font-[font2] text-5xl font-bold text-gray-900 mb-12">
          Partners and sponsors
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex justify-center items-center p-4  transition"
            >
              <img
                src={logo}
                alt={`Client Logo ${index + 1}`}
                className="max-h-60 w-[400px] object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BrandPage
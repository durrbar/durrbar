// ----------------------------------------------------------------------

export type IPricingHome = {
  license: string;
  price: string;
  icons: string[];
  commons: string[];
  options: {
    title: string;
    disabled: boolean;
  }[];
};

export type IPricingMarketing = {
  license: string;
  price: string;
  caption: string;
  icon: string;
  options: string[];
};

export type IPricing01 = {
  license: string;
  price: string;
  icon: string;
  options: {
    title: string;
    disabled: boolean;
  }[];
};

export type IPricing02 = {
  license: string;
  price: string;
  caption?: string;
  icon: string;
  options: {
    title: string;
    disabled: boolean;
    tootip: string;
  }[];
};

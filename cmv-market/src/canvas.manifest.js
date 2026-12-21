export const manifest = {
  screens: {
    scr_hvmst8: { name: "Home", route: "/" },
    scr_v01yv4: { name: "Electronics Category", route: "/category/electronics", position: { "x": 160, "y": 1820 } },
    scr_rmbtky: { name: "Fashion Category", route: "/category/fashion", position: { "x": 1560, "y": 1820 } },
    scr_m5u4ry: { name: "Product Details", route: "/product/1", position: { "x": 2960, "y": 3800 } },
    scr_653kek: { name: "Search Results", route: "/search", position: { "x": 160, "y": 3800 } },
    scr_nrjjz8: { name: "Cart", route: "/cart", position: { "x": 160, "y": 5780 } },
    scr_vndb11: { name: "Checkout", route: "/checkout", position: { "x": 1560, "y": 5780 } },
    scr_dtx69j: { name: "Order Success", route: "/order-success", position: { "x": 2960, "y": 5780 } },
    scr_lj9xnf: { name: "Account Dashboard", route: "/account", position: { "x": 160, "y": 7760 } },
    scr_6wvhir: { name: "Wishlist", route: "/wishlist", position: { "x": 1560, "y": 7760 } },
    scr_l25x39: { name: "Deals", route: "/deals", position: { "x": 1560, "y": 3800 } },
    scr_gjr9i5: { name: "Brands", route: "/brands", position: { "x": 2960, "y": 1820 } },
    scr_3tok4b: { name: "Support", route: "/support", position: { "x": 160, "y": 9740 } },
    scr_tvccri: { name: "Contact", route: "/contact", position: { "x": 1560, "y": 9740 } },
    scr_i8nh13: { name: "About", route: "/about", position: { "x": 160, "y": 11720 } },
    scr_h4kj9y: { name: "FAQ", route: "/faq", position: { "x": 2960, "y": 9740 } },
    scr_l6z0je: { name: "Privacy Policy", route: "/privacy", position: { "x": 1560, "y": 11720 } },
    scr_tvs8t4: { name: "Terms of Service", route: "/terms", position: { "x": 2960, "y": 11720 } },
    scr_lfogpl: { name: "Login", route: "/login", position: { "x": 1560, "y": 13700 } },
    scr_rgzjud: { name: "Sign Up", route: "/signup", position: { "x": 160, "y": 13700 } },
    scr_47290i: { name: "Forgot Password", route: "/forgot-password", position: { "x": 2960, "y": 13700 } },
    scr_vshpa2: { name: "OTP Verification", route: "/otp-verification", position: { "x": 4360, "y": 13700 } }
  },
  sections: {
    sec_5x9g95: { name: "Browse Categories", x: 0, y: 1600, width: 4320, height: 1180 },
    sec_1gvnvy: { name: "Search & Discovery", x: 0, y: 3580, width: 4320, height: 1180 },
    sec_z6019s: { name: "Shopping & Checkout", x: 0, y: 5560, width: 4320, height: 1180 },
    sec_50qr6u: { name: "Account & Wishlist", x: 0, y: 7540, width: 2920, height: 1180 },
    sec_fghvnz: { name: "Support & Help", x: 0, y: 9520, width: 4320, height: 1180 },
    sec_z9c7v4: { name: "Legal & Info", x: 0, y: 11500, width: 4320, height: 1180 },
    sec_km4kj3: { name: "Authentication", x: 0, y: 13480, width: 5720, height: 1180 }
  },
  layers: [
  { kind: "screen", id: "scr_hvmst8" },
  { kind: "section", id: "sec_5x9g95", children: [
    { kind: "screen", id: "scr_v01yv4" },
    { kind: "screen", id: "scr_rmbtky" },
    { kind: "screen", id: "scr_gjr9i5" }]
  },
  { kind: "section", id: "sec_1gvnvy", children: [
    { kind: "screen", id: "scr_653kek" },
    { kind: "screen", id: "scr_l25x39" },
    { kind: "screen", id: "scr_m5u4ry" }]
  },
  { kind: "section", id: "sec_z6019s", children: [
    { kind: "screen", id: "scr_nrjjz8" },
    { kind: "screen", id: "scr_vndb11" },
    { kind: "screen", id: "scr_dtx69j" }]
  },
  { kind: "section", id: "sec_50qr6u", children: [
    { kind: "screen", id: "scr_lj9xnf" },
    { kind: "screen", id: "scr_6wvhir" }]
  },
  { kind: "section", id: "sec_fghvnz", children: [
    { kind: "screen", id: "scr_3tok4b" },
    { kind: "screen", id: "scr_tvccri" },
    { kind: "screen", id: "scr_h4kj9y" }]
  },
  { kind: "section", id: "sec_z9c7v4", children: [
    { kind: "screen", id: "scr_i8nh13" },
    { kind: "screen", id: "scr_l6z0je" },
    { kind: "screen", id: "scr_tvs8t4" }]
  },
  { kind: "section", id: "sec_km4kj3", children: [
    { kind: "screen", id: "scr_rgzjud" },
    { kind: "screen", id: "scr_lfogpl" },
    { kind: "screen", id: "scr_47290i" },
    { kind: "screen", id: "scr_vshpa2" }]
  }]

};
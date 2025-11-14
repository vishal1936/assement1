module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        brandBlue: "#0b7dd1",
        sidebarBg: "#ffffff",
        lightGray: "#f6f7f8",
        panelBg: "#fbfbfb",
      },
      borderRadius: {
        'xl-2': '18px'
      }
    },
  },
  plugins: [],
};

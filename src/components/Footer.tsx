import logo from "@/assets/nextleap-logo.jpg";

export const Footer = () => {
  return (
    <footer className="border-t border-border/60 py-10">
      <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
        <div className="flex items-center gap-2">
          <img src={logo} alt="NextLeap logo" className="h-8 w-8 rounded-lg object-cover" />
          <span className="font-display font-bold">NextLeap</span>
          <span className="text-sm text-muted-foreground">© {new Date().getFullYear()}</span>
        </div>
        <p className="text-sm text-muted-foreground">From scrolling to succeeding.</p>
      </div>
    </footer>
  );
};

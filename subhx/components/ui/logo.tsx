import { Shield } from "lucide-react";

const Logo = () => {
  return (
    <div className="flex items-center space-x-2">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
        <Shield className="h-5 w-5 text-primary-foreground" />
      </div>
      <span className="text-xl font-bold text-primary">SubHX</span>
    </div>
  );
};

export default Logo;

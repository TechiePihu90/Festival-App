// src/components/ui/Card.jsx

export const Card = ({ className, children }) => {
    return <div className={`bg-white rounded-xl shadow-md ${className}`}>{children}</div>;
  };
  
  export const CardContent = ({ className, children }) => {
    return <div className={`p-4 ${className}`}>{children}</div>;
  };
  
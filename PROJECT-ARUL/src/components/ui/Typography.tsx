import React from 'react';
import { Text, TextProps } from 'react-native';
import { useTranslation } from 'react-i18next';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface TypographyProps extends TextProps {
  variant?: 'h1' | 'h2' | 'h3' | 'body' | 'caption' | 'label';
  weight?: 'regular' | 'medium' | 'bold' | 'semibold';
  className?: string;
  children: React.ReactNode;
}

export const Typography: React.FC<TypographyProps> = ({ 
  variant = 'body', 
  weight = 'regular',
  className, 
  children,
  ...props 
}) => {
  const { i18n } = useTranslation();
  const isTamil = i18n.language === 'ta';

  const variantStyles = {
    h1: "text-4xl leading-tight",
    h2: "text-2xl leading-snug",
    h3: "text-xl leading-normal",
    body: "text-base leading-relaxed",
    caption: "text-sm leading-tight",
    label: "text-xs uppercase tracking-widest",
  };

  const fontStyles = isTamil 
    ? {
        regular: "font-tamil",
        medium: "font-tamilBold",
        semibold: "font-tamilBold",
        bold: "font-tamilBold",
      }
    : {
        regular: "font-poppins",
        medium: "font-poppinsSemi",
        semibold: "font-poppinsSemi",
        bold: "font-poppinsBold",
      };

  return (
    <Text 
      className={cn(
        "text-white",
        variantStyles[variant],
        fontStyles[weight],
        className
      )}
      {...props}
    >
      {children}
    </Text>
  );
};


import React, { useEffect, useState } from 'react';
import { Text, TextProps } from 'react-native';
import { useLanguage } from '../../context/LanguageContext';

interface AutoTextProps extends TextProps {
  children: string;
}

export const AutoText: React.FC<AutoTextProps> = ({ children, ...props }) => {
  const { language, t } = useLanguage();
  const [label, setLabel] = useState(children);

  useEffect(() => {
    let active = true;
    t(children).then((res) => {
      if (active) setLabel(res);
    });
    return () => { active = false; };
  }, [children, language]);

  return <Text {...props}>{label}</Text>;
};

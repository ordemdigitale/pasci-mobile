import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { Check } from 'lucide-react-native';
import { ecrireOrganes, lireOrganes, ORGANES_GOUVERNANCE, SaisieOrganes } from '../constants/organesGouvernance';

/** Cases à cocher des organes de gouvernance ; la valeur reste le texte envoyé à l'API. */
export default function OrganesGouvernance({ valeur, onChange }: { valeur: string; onChange: (texte: string) => void }) {
  const [saisie, setSaisie] = useState(() => ({ source: valeur, ...lireOrganes(valeur) }));
  // Valeur changée par le formulaire (réinitialisation)
  if (saisie.source !== valeur) setSaisie({ source: valeur, ...lireOrganes(valeur) });

  const maj = (nouvelle: SaisieOrganes) => {
    const texte = ecrireOrganes(nouvelle);
    setSaisie({ source: texte, ...nouvelle });
    onChange(texte);
  };

  return (
    <View>
      <Text className="text-gray-700 text-sm mb-1" style={{ fontFamily: 'Karla-Regular' }}>
        Organes de gouvernance
      </Text>
      {ORGANES_GOUVERNANCE.map(({ code, label }) => {
        const coche = saisie.codes.includes(code);
        return (
          <TouchableOpacity
            key={code}
            className="flex-row items-center py-2.5"
            activeOpacity={0.8}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: coche }}
            onPress={() =>
              maj({
                codes: coche ? saisie.codes.filter((c) => c !== code) : [...saisie.codes, code],
                autre: saisie.autre,
              })
            }
          >
            <View
              className={`w-5 h-5 rounded border items-center justify-center mr-3 ${coche ? 'bg-[#E05017] border-[#E05017]' : 'bg-gray-50 border-gray-300'}`}
            >
              {coche && <Check size={14} color="white" />}
            </View>
            <Text className="text-gray-800 text-sm flex-1" style={{ fontFamily: 'Karla-Regular' }}>
              {label} ({code})
            </Text>
          </TouchableOpacity>
        );
      })}
      <TextInput
        className="border border-gray-200 rounded-lg px-4 py-3 mt-1 text-gray-900 bg-gray-50"
        style={{ fontFamily: 'Karla-Regular' }}
        placeholder="Autre organe (facultatif)"
        placeholderTextColor="#9ca3af"
        value={saisie.autre}
        onChangeText={(autre) => maj({ codes: saisie.codes, autre })}
      />
    </View>
  );
}

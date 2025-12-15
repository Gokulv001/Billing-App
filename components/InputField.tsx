import React, { useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  placeholder: string;
  value?: string;
  onChangeText?: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: any;
  icon?: keyof typeof Ionicons.glyphMap;
}

const InputField: React.FC<Props> = ({
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType,
  icon,
}) => {
  const [hidePassword, setHidePassword] = useState(secureTextEntry);

  return (
    <View style={styles.container}>
      {/* Left icon */}
      {icon && (
        <Ionicons
          name={icon}
          size={20}
          color="#A855F7"
          style={styles.leftIcon}
        />
      )}

      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={hidePassword}
        keyboardType={keyboardType}
        autoCapitalize="none"
        style={[
          styles.input,
          { paddingLeft: icon ? 44 : 16 },
        ]}
      />

      {/* Eye icon */}
      {secureTextEntry && (
        <TouchableOpacity
          style={styles.eye}
          onPress={() => setHidePassword(!hidePassword)}
        >
          <Ionicons
            name={hidePassword ? 'eye-off-outline' : 'eye-outline'}
            size={20}
            color="#6B7280"
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 56,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E8ECF4',
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },

  input: {
    flex: 1,
    fontSize: 15,
    color: '#1F2937',
    paddingRight: 44,
  },

  leftIcon: {
    position: 'absolute',
    left: 16,
  },

  eye: {
    position: 'absolute',
    right: 16,
  },
});

export default InputField;

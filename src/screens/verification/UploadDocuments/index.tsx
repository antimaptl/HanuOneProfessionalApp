import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../theme/colors';
import VerificationStepIndicator from '../components/VerificationStepIndicator';
import { styles } from './UploadDocuments.styles';

interface DocumentItem {
  id: string;
  title: string;
  required: boolean;
  icon: string;
  format: string;
}

interface UploadDocumentsScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
  };
}

export const UploadDocumentsScreen: React.FC<UploadDocumentsScreenProps> = ({
  navigation,
}) => {
  const documents: DocumentItem[] = [
    {
      id: 'med_reg',
      title: 'Medical Registration Certificate',
      required: true,
      icon: 'file-document-outline',
      format: 'PDF, JPG, PNG (Max 5MB)',
    },
    {
      id: 'qual_cert',
      title: 'Qualification Certificates',
      required: true,
      icon: 'certificate-outline',
      format: 'PDF, JPG, PNG (Max 5MB)',
    },
    {
      id: 'id_proof',
      title: 'Identity Proof (Aadhaar/Passport)',
      required: true,
      icon: 'card-account-details-outline',
      format: 'PDF, JPG, PNG (Max 5MB)',
    },
    {
      id: 'profile_pic',
      title: 'Profile Photo',
      required: true,
      icon: 'account-circle-outline',
      format: 'PDF, JPG, PNG (Max 5MB)',
    },
    {
      id: 'add_cert',
      title: 'Additional Certificate (Optional)',
      required: false,
      icon: 'file-plus-outline',
      format: 'PDF, JPG, PNG (Max 5MB)',
    },
  ];

  const [uploadedMap, setUploadedMap] = useState<Record<string, boolean>>({
    med_reg: true,
    qual_cert: true,
    id_proof: true,
    profile_pic: true,
  });

  const handleToggleUpload = (id: string) => {
    setUploadedMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleContinue = () => {
    navigation.navigate('ReviewProfile');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" />

      {/* Top Header & Step Indicator */}
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Back">
          <MaterialCommunityIcons
            name="chevron-left"
            size={28}
            color={colors.textBrandHigh}
          />
        </Pressable>

        <VerificationStepIndicator currentStep={4} totalSteps={4} />

        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>Upload Documents</Text>
          <Text style={styles.subtitle}>
            Upload required documents for verification.
          </Text>
        </View>

        {/* Documents Cards List */}
        <View style={styles.cardsList}>
          {documents.map((doc) => {
            const isUploaded = uploadedMap[doc.id];

            return (
              <View key={doc.id} style={styles.docCard}>
                <View style={styles.docIconBox}>
                  <MaterialCommunityIcons
                    name={doc.icon}
                    size={22}
                    color={colors.primary}
                  />
                </View>

                <View style={styles.docTextWrapper}>
                  <Text style={styles.docTitle}>
                    {doc.title}
                    {doc.required && <Text style={styles.required}> *</Text>}
                  </Text>
                  <Text style={styles.docFormat}>{doc.format}</Text>
                </View>

                <Pressable
                  onPress={() => handleToggleUpload(doc.id)}
                  style={isUploaded ? styles.uploadedBadge : styles.uploadButton}
                  accessibilityRole="button">
                  {isUploaded ? (
                    <>
                      <MaterialCommunityIcons
                        name="check"
                        size={14}
                        color={colors.successDark}
                      />
                      <Text style={styles.uploadedText}>Uploaded</Text>
                    </>
                  ) : (
                    <Text style={styles.uploadButtonText}>Upload</Text>
                  )}
                </Pressable>
              </View>
            );
          })}
        </View>
      </ScrollView>

      {/* Bottom Continue Button */}
      <View style={styles.bottomContainer}>
        <Pressable
          onPress={handleContinue}
          style={styles.continueButton}
          accessibilityRole="button">
          <Text style={styles.continueButtonText}>Continue</Text>
          <MaterialCommunityIcons
            name="arrow-right"
            size={19}
            color={colors.white}
            style={styles.buttonIcon}
          />
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default UploadDocumentsScreen;

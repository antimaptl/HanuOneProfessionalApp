import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { fetchNotesByPatient } from '../../../store/clinicalNotes/clinicalNotesSlice';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'ClinicalNotes'>;
type RouteProps = RouteProp<RootStackParamList, 'ClinicalNotes'>;

export const ClinicalNotesScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();

  const patientId = route.params?.patientId || 'PAT-001245';
  const patientName = route.params?.patientName || 'Priya Sharma';

  const { notes, isLoading } = useAppSelector((state) => state.clinicalNotes);

  const [activeFilter, setActiveFilter] = useState<'ALL' | 'SOAP' | 'PROGRESS' | 'DISCHARGE' | 'REFERRAL'>('ALL');

  useEffect(() => {
    dispatch(fetchNotesByPatient(patientId));
  }, [dispatch, patientId]);

  const filteredNotes = notes.filter((n) => {
    if (activeFilter === 'ALL') return true;
    return n.note_type === activeFilter;
  });

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerBadge}>SCREEN D32 • CLINICAL NOTES</Text>
          <Text style={styles.headerTitle}>Clinical Documentation</Text>
        </View>
        <TouchableOpacity
          style={styles.addNoteBtn}
          onPress={() =>
            navigation.navigate('AddClinicalNote', {
              patientId,
              patientName,
            })
          }>
          <Text style={styles.addNoteBtnText}>+ New Note</Text>
        </TouchableOpacity>
      </View>

      {/* Patient Strip */}
      <View style={styles.patientStrip}>
        <View style={styles.patientAvatar}>
          <Text style={styles.patientAvatarText}>{patientName.charAt(0)}</Text>
        </View>
        <View style={styles.patientDetails}>
          <Text style={styles.patientNameText}>{patientName}</Text>
          <Text style={styles.patientSubText}>Medical Record: {patientId}</Text>
        </View>
      </View>

      {/* Category Filter Chips */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow}>
        {(['ALL', 'SOAP', 'PROGRESS', 'DISCHARGE', 'REFERRAL'] as const).map((filter) => (
          <TouchableOpacity
            key={filter}
            style={[styles.filterChip, activeFilter === filter && styles.filterChipActive]}
            onPress={() => setActiveFilter(filter)}>
            <Text style={[styles.filterChipText, activeFilter === filter && styles.filterChipTextActive]}>
              {filter === 'ALL' ? 'All Notes' : filter}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Notes List */}
      <ScrollView style={styles.scrollArea} showsVerticalScrollIndicator={false}>
        {isLoading ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color="#005953" />
            <Text style={styles.loadingText}>Loading Clinical Notes...</Text>
          </View>
        ) : filteredNotes.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>📝</Text>
            <Text style={styles.emptyTitle}>No clinical notes recorded</Text>
            <Text style={styles.emptySubtitle}>Tap "+ New Note" above to write a standardized SOAP note.</Text>
          </View>
        ) : (
          filteredNotes.map((note) => (
            <TouchableOpacity
              key={note.note_id}
              style={styles.noteCard}
              activeOpacity={0.8}
              onPress={() => navigation.navigate('ClinicalNoteDetails', { noteId: note.note_id })}>
              <View style={styles.noteCardHeader}>
                <View style={styles.typeBadge}>
                  <Text style={styles.typeBadgeText}>{note.note_type}</Text>
                </View>
                <Text style={styles.noteDate}>
                  {new Date(note.created_at).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </Text>
              </View>

              <Text style={styles.noteTitle}>{note.title}</Text>

              {/* SOAP Excerpt */}
              <View style={styles.soapSnippetBox}>
                <Text style={styles.soapSnippetLabel}>S: </Text>
                <Text style={styles.soapSnippetText} numberOfLines={2}>
                  {note.subjective}
                </Text>
              </View>

              <View style={styles.soapSnippetBox}>
                <Text style={styles.soapSnippetLabel}>A: </Text>
                <Text style={styles.soapSnippetText} numberOfLines={1}>
                  {note.assessment}
                </Text>
              </View>

              <View style={styles.noteCardFooter}>
                <Text style={styles.doctorAuthor}>✍️ {note.author_doctor_name}</Text>
                {note.amendments?.length > 0 && (
                  <View style={styles.amendmentTag}>
                    <Text style={styles.amendmentTagText}>
                      {note.amendments.length} Addendum
                    </Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7F6',
  },
  header: {
    backgroundColor: '#005953',
    paddingTop: 48,
    paddingBottom: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerTitleWrap: {
    flex: 1,
    marginLeft: 12,
  },
  headerBadge: {
    color: '#80CBC4',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  addNoteBtn: {
    backgroundColor: '#00A884',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  addNoteBtnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  patientStrip: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E2EBE9',
  },
  patientAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E0F2F1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  patientAvatarText: {
    color: '#005953',
    fontWeight: 'bold',
    fontSize: 16,
  },
  patientDetails: {
    flex: 1,
  },
  patientNameText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1A2E2C',
  },
  patientSubText: {
    fontSize: 11,
    color: '#637D7A',
  },
  filterRow: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E2EBE9',
  },
  filterChip: {
    backgroundColor: '#F4F7F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
  },
  filterChipActive: {
    backgroundColor: '#005953',
  },
  filterChipText: {
    fontSize: 12,
    color: '#637D7A',
    fontWeight: '600',
  },
  filterChipTextActive: {
    color: '#fff',
  },
  scrollArea: {
    flex: 1,
    padding: 16,
  },
  loadingBox: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 8,
    color: '#637D7A',
    fontSize: 13,
  },
  emptyCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    marginTop: 20,
  },
  emptyIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1A2E2C',
  },
  emptySubtitle: {
    fontSize: 12,
    color: '#8FA3A1',
    textAlign: 'center',
    marginTop: 4,
  },
  noteCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  noteCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  typeBadge: {
    backgroundColor: '#E0F2F1',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  typeBadgeText: {
    color: '#005953',
    fontSize: 10,
    fontWeight: 'bold',
  },
  noteDate: {
    fontSize: 11,
    color: '#8FA3A1',
  },
  noteTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1A2E2C',
    marginBottom: 8,
  },
  soapSnippetBox: {
    flexDirection: 'row',
    marginTop: 4,
  },
  soapSnippetLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#005953',
  },
  soapSnippetText: {
    flex: 1,
    fontSize: 12,
    color: '#496361',
    lineHeight: 16,
  },
  noteCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F4F7F6',
  },
  doctorAuthor: {
    fontSize: 11,
    color: '#637D7A',
  },
  amendmentTag: {
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  amendmentTagText: {
    color: '#E65100',
    fontSize: 10,
    fontWeight: 'bold',
  },
});

export default ClinicalNotesScreen;

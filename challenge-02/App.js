import React, { useMemo, useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

const initialTasks = [
  {
    id: 'expo',
    title: 'Expo ön hazırlık',
    tag: 'Kurulum',
    level: 'Kolay 949248',
    done: true,
    detail: 'Expo projesi oluşturulur, npm bağımlılıkları kurulur ve web/telefon ön izlemesi alınır.'
  },
  {
    id: 'android',
    title: 'Android Studio ortamı',
    tag: 'Yerel',
    level: 'Geliştirme',
    done: false,
    detail: 'Android Studio, emulator ve SDK kurulumu tamamlandıktan sonra proje yerelde test edilir.'
  },
  {
    id: 'github',
    title: 'GitHub teslim düzeni',
    tag: 'Teslim',
    level: 'README',
    done: false,
    detail: 'Public repo, README, ekran görüntüsü ve çalıştırma adımları teslim için hazırlanır.'
  }
];

function TabButton({ active, label, onPress }) {
  return (
    <Pressable onPress={onPress} style={[styles.tabButton, active && styles.tabButtonActive]}>
      <Text style={[styles.tabText, active && styles.tabTextActive]}>{label}</Text>
    </Pressable>
  );
}

function ProgressBar({ total, completed }) {
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <View style={styles.progressPanel}>
      <View style={styles.progressHeader}>
        <Text style={styles.progressTitle}>Yerel geliştirme ilerlemesi</Text>
        <Text style={styles.progressPercent}>%{percent}</Text>
      </View>
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${percent}%` }]} />
      </View>
      <Text style={styles.progressText}>
        {completed}/{total} adım tamamlandı
      </Text>
    </View>
  );
}

function TaskCard({ selected, task, onPress, onToggle }) {
  return (
    <Pressable onPress={onPress} style={[styles.taskCard, selected && styles.taskCardSelected]}>
      <View style={styles.taskTopline}>
        <Text style={styles.taskTag}>{task.tag}</Text>
        <Pressable onPress={onToggle} style={[styles.checkButton, task.done && styles.checkButtonDone]}>
          <Text style={[styles.checkText, task.done && styles.checkTextDone]}>{task.done ? 'Tamam' : 'Bekliyor'}</Text>
        </Pressable>
      </View>
      <Text style={styles.taskTitle}>{task.title}</Text>
      <Text style={styles.taskLevel}>{task.level}</Text>
      <Text style={styles.taskDetail}>{task.detail}</Text>
    </Pressable>
  );
}

function BoardScreen({ tasks, selectedTaskId, onSelectTask, onToggleTask }) {
  const completed = tasks.filter((task) => task.done).length;

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <ProgressBar total={tasks.length} completed={completed} />
      <Text style={styles.sectionTitle}>Checklist</Text>
      <Text style={styles.bodyText}>
        Challenge 02 için Expo ön hazırlığı, Android Studio yerel geliştirme ve GitHub teslim adımları takip edilir.
      </Text>
      <View style={styles.taskList}>
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            selected={task.id === selectedTaskId}
            task={task}
            onPress={() => onSelectTask(task.id)}
            onToggle={() => onToggleTask(task.id)}
          />
        ))}
      </View>
    </ScrollView>
  );
}

function DetailScreen({ task }) {
  if (!task) {
    return (
      <View style={styles.statePanel}>
        <Text style={styles.stateTitle}>Bir görev seçilmedi</Text>
        <Text style={styles.stateText}>Checklist ekranından bir görev seçerek detayını inceleyebilirsin.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <View style={styles.detailPanel}>
        <Text style={styles.taskTag}>{task.tag}</Text>
        <Text style={styles.detailTitle}>{task.title}</Text>
        <Text style={styles.detailMeta}>{task.level}</Text>
        <Text style={styles.detailText}>{task.detail}</Text>
        <View style={[styles.statusBox, task.done ? styles.statusDone : styles.statusWaiting]}>
          <Text style={styles.statusText}>{task.done ? 'Bu adım tamamlandı.' : 'Bu adım üzerinde çalışılabilir.'}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

function NotesScreen({ notes, onAddNote }) {
  const [note, setNote] = useState('');

  const addNote = () => {
    const cleanNote = note.trim();
    if (!cleanNote) {
      return;
    }
    onAddNote(cleanNote);
    setNote('');
  };

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={styles.sectionTitle}>Teslim Notları</Text>
      <Text style={styles.bodyText}>
        README veya sınıf teslimine eklenecek kısa notları bu ekranda tutuyorum.
      </Text>
      <TextInput
        value={note}
        onChangeText={setNote}
        placeholder="Örn: README içine çalıştırma adımlarını ekledim"
        placeholderTextColor="#768294"
        style={styles.input}
      />
      <Pressable onPress={addNote} style={styles.primaryButton}>
        <Text style={styles.primaryButtonText}>Not Ekle</Text>
      </Pressable>

      <View style={styles.noteList}>
        {notes.length === 0 ? (
          <View style={styles.emptyPanel}>
            <Text style={styles.emptyTitle}>Henüz not yok</Text>
            <Text style={styles.emptyText}>Bu alan empty state örneği olarak boş başlar.</Text>
          </View>
        ) : (
          notes.map((item) => (
            <View key={item.id} style={styles.noteItem}>
              <Text style={styles.noteText}>{item.text}</Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('board');
  const [tasks, setTasks] = useState(initialTasks);
  const [selectedTaskId, setSelectedTaskId] = useState('expo');
  const [notes, setNotes] = useState([]);

  const selectedTask = useMemo(
    () => tasks.find((task) => task.id === selectedTaskId),
    [selectedTaskId, tasks]
  );

  const completed = useMemo(() => tasks.filter((task) => task.done).length, [tasks]);

  const toggleTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) => (task.id === taskId ? { ...task, done: !task.done } : task))
    );
  };

  const addNote = (text) => {
    setNotes((currentNotes) => [{ id: Date.now().toString(), text }, ...currentNotes]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.kicker}>Challenge 02</Text>
          <Text style={styles.title}>LocalDev Board</Text>
          <Text style={styles.subtitle}>
            231118008 / Kolay tercih: 949248 / {completed} görev tamam
          </Text>
        </View>

        <View style={styles.tabs}>
          <TabButton active={activeTab === 'board'} label="Board" onPress={() => setActiveTab('board')} />
          <TabButton active={activeTab === 'detail'} label="Detay" onPress={() => setActiveTab('detail')} />
          <TabButton active={activeTab === 'notes'} label="Notlar" onPress={() => setActiveTab('notes')} />
        </View>

        {activeTab === 'board' ? (
          <BoardScreen
            tasks={tasks}
            selectedTaskId={selectedTaskId}
            onSelectTask={(taskId) => {
              setSelectedTaskId(taskId);
              setActiveTab('detail');
            }}
            onToggleTask={toggleTask}
          />
        ) : null}
        {activeTab === 'detail' ? <DetailScreen task={selectedTask} /> : null}
        {activeTab === 'notes' ? <NotesScreen notes={notes} onAddNote={addNote} /> : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#101216'
  },
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 36
  },
  header: {
    paddingBottom: 16
  },
  kicker: {
    color: '#8be9d4',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0,
    textTransform: 'uppercase'
  },
  title: {
    color: '#f6f7fb',
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 5
  },
  subtitle: {
    color: '#aab3c2',
    fontSize: 14,
    marginTop: 6
  },
  tabs: {
    backgroundColor: '#1a1f27',
    borderRadius: 8,
    flexDirection: 'row',
    gap: 5,
    padding: 5
  },
  tabButton: {
    alignItems: 'center',
    borderRadius: 6,
    flex: 1,
    paddingVertical: 10
  },
  tabButtonActive: {
    backgroundColor: '#2b3543'
  },
  tabText: {
    color: '#8d98aa',
    fontSize: 13,
    fontWeight: '800'
  },
  tabTextActive: {
    color: '#f6f7fb'
  },
  screen: {
    paddingBottom: 30,
    paddingTop: 18
  },
  progressPanel: {
    backgroundColor: '#1a1f27',
    borderColor: '#2d3644',
    borderRadius: 8,
    borderWidth: 1,
    padding: 16
  },
  progressHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  progressTitle: {
    color: '#f6f7fb',
    fontSize: 16,
    fontWeight: '900'
  },
  progressPercent: {
    color: '#8be9d4',
    fontSize: 22,
    fontWeight: '900'
  },
  progressTrack: {
    backgroundColor: '#101216',
    borderRadius: 8,
    height: 10,
    marginTop: 12,
    overflow: 'hidden'
  },
  progressFill: {
    backgroundColor: '#8be9d4',
    height: 10
  },
  progressText: {
    color: '#aab3c2',
    fontSize: 13,
    marginTop: 9
  },
  sectionTitle: {
    color: '#f6f7fb',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 18
  },
  bodyText: {
    color: '#aab3c2',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 7
  },
  taskList: {
    gap: 12,
    marginTop: 16
  },
  taskCard: {
    backgroundColor: '#1a1f27',
    borderColor: '#2d3644',
    borderRadius: 8,
    borderWidth: 1,
    padding: 14
  },
  taskCardSelected: {
    borderColor: '#8be9d4'
  },
  taskTopline: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  taskTag: {
    color: '#8be9d4',
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase'
  },
  checkButton: {
    borderColor: '#ffca78',
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 6
  },
  checkButtonDone: {
    backgroundColor: '#18372f',
    borderColor: '#8be9d4'
  },
  checkText: {
    color: '#ffca78',
    fontSize: 12,
    fontWeight: '900'
  },
  checkTextDone: {
    color: '#8be9d4'
  },
  taskTitle: {
    color: '#f6f7fb',
    fontSize: 18,
    fontWeight: '900',
    marginTop: 10
  },
  taskLevel: {
    color: '#ffca78',
    fontSize: 12,
    fontWeight: '800',
    marginTop: 4
  },
  taskDetail: {
    color: '#aab3c2',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 8
  },
  detailPanel: {
    backgroundColor: '#1a1f27',
    borderColor: '#2d3644',
    borderRadius: 8,
    borderWidth: 1,
    padding: 18
  },
  detailTitle: {
    color: '#f6f7fb',
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 12
  },
  detailMeta: {
    color: '#ffca78',
    fontSize: 13,
    fontWeight: '900',
    marginTop: 6
  },
  detailText: {
    color: '#c8d0dc',
    fontSize: 15,
    lineHeight: 23,
    marginTop: 14
  },
  statusBox: {
    borderRadius: 8,
    marginTop: 16,
    padding: 14
  },
  statusDone: {
    backgroundColor: '#18372f'
  },
  statusWaiting: {
    backgroundColor: '#3b2b14'
  },
  statusText: {
    color: '#f6f7fb',
    fontSize: 14,
    fontWeight: '900'
  },
  statePanel: {
    backgroundColor: '#1a1f27',
    borderColor: '#2d3644',
    borderRadius: 8,
    borderWidth: 1,
    marginTop: 18,
    padding: 18
  },
  stateTitle: {
    color: '#f6f7fb',
    fontSize: 20,
    fontWeight: '900'
  },
  stateText: {
    color: '#aab3c2',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8
  },
  input: {
    backgroundColor: '#1a1f27',
    borderColor: '#2d3644',
    borderRadius: 8,
    borderWidth: 1,
    color: '#f6f7fb',
    fontSize: 14,
    marginTop: 16,
    padding: 14
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: '#8be9d4',
    borderRadius: 8,
    marginTop: 10,
    paddingVertical: 14
  },
  primaryButtonText: {
    color: '#101216',
    fontSize: 15,
    fontWeight: '900'
  },
  noteList: {
    gap: 10,
    marginTop: 16
  },
  emptyPanel: {
    backgroundColor: '#1a1f27',
    borderColor: '#2d3644',
    borderRadius: 8,
    borderWidth: 1,
    padding: 16
  },
  emptyTitle: {
    color: '#f6f7fb',
    fontSize: 17,
    fontWeight: '900'
  },
  emptyText: {
    color: '#aab3c2',
    fontSize: 13,
    marginTop: 6
  },
  noteItem: {
    backgroundColor: '#1a1f27',
    borderColor: '#8be9d4',
    borderRadius: 8,
    borderWidth: 1,
    padding: 14
  },
  noteText: {
    color: '#f6f7fb',
    fontSize: 14,
    fontWeight: '800'
  }
});

import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { Camera } from 'phosphor-react-native';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { PrimaryButton } from '../../components/common/PrimaryButton';
import { Avatar } from '../../components/profile/Avatar';
import { PressableScale } from '../../components/common/PressableScale';
import { Note, Page } from '../../components/profile/ui';
import { updateProfile } from '../../services/account';
import { ApiError } from '../../services/apiClient';
import { errorMessage } from '../../services/commerce/http';
import { updateUser, useAuth } from '../../store/auth';
import { GUTTER } from '../../theme/spacing';
import { useSpec } from '../../theme/profileSpec';
import { cleanMobile, isValidMobile } from '../../utils/validation';

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

/** Edit name / mobile / email. Saved on this device immediately; sent to the backend when it is connected. */
export default function EditProfileScreen() {
  const s = useSpec();
  const { user } = useAuth();
  const [name, setName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const errs = {
    name: name.trim().length < 2 ? 'Enter your name' : '',
    phone: phone.trim() && !isValidMobile(phone) ? 'Enter a valid 10-digit mobile number' : '',
    email: email.trim() && !isEmail(email.trim()) ? 'Enter a valid email address' : '',
  };
  const ok = !errs.name && !errs.phone && !errs.email;

  const save = async () => {
    if (!ok || busy) return;
    setBusy(true);
    setMsg(null);
    const next = { name: name.trim(), phone: phone.trim() ? cleanMobile(phone) : undefined, email: email.trim() || undefined };
    updateUser(next);
    try {
      await updateProfile(next);
      router.back();
    } catch (e) {
      if (e instanceof ApiError && e.code === 'NOT_CONFIGURED') router.back(); // saved on this device; backend not connected yet
      else setMsg(`Saved on this device, but couldn’t update your account: ${errorMessage(e)}`);
    } finally {
      setBusy(false);
    }
  };

  const pickPhoto = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return setMsg('Allow photo access in Settings to choose a profile photo.');
    const r = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 0.5, base64: true });
    const a = r.canceled ? null : r.assets[0];
    if (a?.base64) { updateUser({ photo: `data:image/jpeg;base64,${a.base64}` }); setMsg(null); }
  };

  const field = (label: string, value: string, set: (v: string) => void, err: string, props: object = {}) => (
    <View>
      <Text style={{ color: s.textSecondary, fontSize: 12.5, fontWeight: '700', marginBottom: 6, marginLeft: 4 }}>{label}</Text>
      <TextInput value={value} onChangeText={set} accessibilityLabel={label} placeholderTextColor={s.textMuted} style={[styles.input, { color: s.textPrimary, backgroundColor: s.card, borderColor: err ? s.accent : s.border }]} {...props} />
      {err ? <Text style={{ color: s.accent, fontSize: 12.5, marginTop: 4, marginLeft: 4 }}>{err}</Text> : null}
    </View>
  );

  return (
    <Page title="Edit Profile">
      <View style={{ alignItems: 'center', gap: 10, paddingTop: 6 }}>
        <PressableScale onPress={pickPhoto} accessibilityRole="button" accessibilityLabel="Change profile photo">
          <Avatar name={name || 'S'} photo={user?.photo} size={104} />
          <View style={[styles.cam, { backgroundColor: s.accent, borderColor: s.background }]}><Camera size={16} weight="fill" color="#FFFFFF" /></View>
        </PressableScale>
        <View style={{ flexDirection: 'row', gap: 18 }}>
          <PressableScale onPress={pickPhoto} accessibilityRole="button"><Text style={{ color: s.accent, fontWeight: '800' }}>{user?.photo ? 'Change photo' : 'Add photo'}</Text></PressableScale>
          {user?.photo ? <PressableScale onPress={() => updateUser({ photo: undefined })} accessibilityRole="button"><Text style={{ color: s.textSecondary, fontWeight: '700' }}>Remove</Text></PressableScale> : null}
        </View>
      </View>
      <View style={{ paddingHorizontal: GUTTER, gap: 14 }}>
        {field('Full name', name, setName, name ? errs.name : '', { autoCapitalize: 'words', placeholder: 'Your name' })}
        {field('Mobile number', phone, setPhone, errs.phone, { keyboardType: 'phone-pad', placeholder: '10-digit mobile', maxLength: 12 })}
        {field('Email', email, setEmail, errs.email, { keyboardType: 'email-address', autoCapitalize: 'none', placeholder: 'you@example.com' })}
        {msg ? <Text style={{ color: s.accent, fontSize: 13 }}>{msg}</Text> : null}
        <PrimaryButton label="Save changes" onPress={save} loading={busy} disabled={!ok} />
      </View>
      <Note>Changes are saved on this device straight away.</Note>
    </Page>
  );
}
const styles = StyleSheet.create({
  cam: { position: 'absolute', right: 0, bottom: 2, width: 32, height: 32, borderRadius: 16, borderWidth: 3, alignItems: 'center', justifyContent: 'center' },
  input: { height: 52, borderRadius: 16, borderWidth: 1.5, paddingHorizontal: 16, fontSize: 15 } });
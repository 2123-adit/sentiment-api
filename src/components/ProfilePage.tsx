import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { User, Mail, Briefcase, Calendar } from 'lucide-react';
import { Separator } from './ui/separator';

export function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Pengguna Demo',
    email: 'demo@analisissintimen.com',
    organization: 'Perusahaan ABC',
    joinDate: 'Oktober 2025',
  });

  const [tempProfile, setTempProfile] = useState(profile);

  const handleSave = () => {
    setProfile(tempProfile);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempProfile(profile);
    setIsEditing(false);
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2">Profil Akun</h2>
        <p className="text-sm text-muted-foreground">
          Kelola informasi profil dan preferensi akun Anda
        </p>
      </div>

      <Card className="p-6">
        <div className="flex items-start gap-6 mb-6">
          <Avatar className="w-24 h-24">
            <AvatarImage src="" alt={profile.name} />
            <AvatarFallback className="text-2xl">
              {getInitials(profile.name)}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1">
            <h3 className="mb-1">{profile.name}</h3>
            <p className="text-sm text-muted-foreground mb-4">{profile.email}</p>
            <Button
              variant={isEditing ? 'outline' : 'default'}
              size="sm"
              onClick={() => setIsEditing(!isEditing)}
            >
              {isEditing ? 'Batal Edit' : 'Edit Profil'}
            </Button>
          </div>
        </div>

        <Separator className="my-6" />

        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Nama Lengkap
                </div>
              </Label>
              {isEditing ? (
                <Input
                  id="name"
                  value={tempProfile.name}
                  onChange={(e) =>
                    setTempProfile({ ...tempProfile, name: e.target.value })
                  }
                />
              ) : (
                <p className="text-sm px-3 py-2 bg-muted rounded-md">{profile.name}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email
                </div>
              </Label>
              {isEditing ? (
                <Input
                  id="email"
                  type="email"
                  value={tempProfile.email}
                  onChange={(e) =>
                    setTempProfile({ ...tempProfile, email: e.target.value })
                  }
                />
              ) : (
                <p className="text-sm px-3 py-2 bg-muted rounded-md">{profile.email}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="organization">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  Organisasi
                </div>
              </Label>
              {isEditing ? (
                <Input
                  id="organization"
                  value={tempProfile.organization}
                  onChange={(e) =>
                    setTempProfile({ ...tempProfile, organization: e.target.value })
                  }
                />
              ) : (
                <p className="text-sm px-3 py-2 bg-muted rounded-md">
                  {profile.organization}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Bergabung Sejak
                </div>
              </Label>
              <p className="text-sm px-3 py-2 bg-muted rounded-md">{profile.joinDate}</p>
            </div>
          </div>

          {isEditing && (
            <div className="flex gap-2 pt-4">
              <Button onClick={handleSave}>Simpan Perubahan</Button>
              <Button variant="outline" onClick={handleCancel}>
                Batal
              </Button>
            </div>
          )}
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="mb-4">Statistik Penggunaan</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl mb-1">24</div>
            <div className="text-sm text-muted-foreground">Total Analisis</div>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl mb-1">3</div>
            <div className="text-sm text-muted-foreground">Kategori Aktif</div>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <div className="text-2xl mb-1">1,234</div>
            <div className="text-sm text-muted-foreground">Kata Dianalisis</div>
          </div>
        </div>
      </Card>
    </div>
  );
}

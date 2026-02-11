import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { User, Mail, Briefcase, Calendar, Edit } from 'lucide-react';

export function MobileProfilePage() {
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
    <div className="space-y-3 p-4">
      <Card className="p-4">
        <div className="flex flex-col items-center text-center mb-4">
          <Avatar className="w-20 h-20 mb-3">
            <AvatarImage src="" alt={profile.name} />
            <AvatarFallback className="text-xl">
              {getInitials(profile.name)}
            </AvatarFallback>
          </Avatar>
          <h3 className="text-base mb-1">{profile.name}</h3>
          <p className="text-xs text-muted-foreground mb-3">{profile.email}</p>
          <Button
            variant={isEditing ? 'outline' : 'default'}
            size="sm"
            onClick={() => setIsEditing(!isEditing)}
            className="text-xs"
          >
            <Edit className="w-3 h-3 mr-1" />
            {isEditing ? 'Batal' : 'Edit Profil'}
          </Button>
        </div>

        <div className="space-y-3 pt-3 border-t">
          <div className="space-y-1.5">
            <Label htmlFor="name" className="text-xs flex items-center gap-1.5">
              <User className="w-3 h-3" />
              Nama Lengkap
            </Label>
            {isEditing ? (
              <Input
                id="name"
                value={tempProfile.name}
                onChange={(e) =>
                  setTempProfile({ ...tempProfile, name: e.target.value })
                }
                className="text-sm"
              />
            ) : (
              <p className="text-sm px-3 py-1.5 bg-muted rounded">{profile.name}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="email" className="text-xs flex items-center gap-1.5">
              <Mail className="w-3 h-3" />
              Email
            </Label>
            {isEditing ? (
              <Input
                id="email"
                type="email"
                value={tempProfile.email}
                onChange={(e) =>
                  setTempProfile({ ...tempProfile, email: e.target.value })
                }
                className="text-sm"
              />
            ) : (
              <p className="text-sm px-3 py-1.5 bg-muted rounded">{profile.email}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="organization" className="text-xs flex items-center gap-1.5">
              <Briefcase className="w-3 h-3" />
              Organisasi
            </Label>
            {isEditing ? (
              <Input
                id="organization"
                value={tempProfile.organization}
                onChange={(e) =>
                  setTempProfile({ ...tempProfile, organization: e.target.value })
                }
                className="text-sm"
              />
            ) : (
              <p className="text-sm px-3 py-1.5 bg-muted rounded">
                {profile.organization}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs flex items-center gap-1.5">
              <Calendar className="w-3 h-3" />
              Bergabung Sejak
            </Label>
            <p className="text-sm px-3 py-1.5 bg-muted rounded">{profile.joinDate}</p>
          </div>

          {isEditing && (
            <div className="flex gap-2 pt-2">
              <Button onClick={handleSave} size="sm" className="flex-1 text-xs">
                Simpan
              </Button>
              <Button variant="outline" onClick={handleCancel} size="sm" className="flex-1 text-xs">
                Batal
              </Button>
            </div>
          )}
        </div>
      </Card>

      <Card className="p-4">
        <h3 className="text-sm mb-3">Statistik Penggunaan</h3>
        <div className="grid grid-cols-3 gap-2">
          <div className="p-3 bg-purple-50 rounded-lg text-center">
            <div className="text-lg mb-0.5">24</div>
            <div className="text-xs text-muted-foreground">Analisis</div>
          </div>
          <div className="p-3 bg-blue-50 rounded-lg text-center">
            <div className="text-lg mb-0.5">3</div>
            <div className="text-xs text-muted-foreground">Kategori</div>
          </div>
          <div className="p-3 bg-green-50 rounded-lg text-center">
            <div className="text-lg mb-0.5">1.2K</div>
            <div className="text-xs text-muted-foreground">Kata</div>
          </div>
        </div>
      </Card>
    </div>
  );
}

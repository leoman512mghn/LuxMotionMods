import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const DiscordLogin = ({ onLogin }) => {
  const [discordId, setDiscordId] = useState('');
  const [discordName, setDiscordName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!discordId || !discordName) return;

    setIsLoading(true);

    try {
      // Send login data to Discord webhook
      const webhookUrl = 'https://discord.com/api/webhooks/1404431355596771398/m6nxGaZNiRw2e_lobA6qXaTZqthujohKXN_vDEa6CWGL1tRuft5Tt8pUMME5GZItCB8m';
      
      await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          embeds: [{
            title: '🎮 تسجيل دخول جديد - LuxMotion Mods',
            color: 0xFFD700,
            fields: [
              {
                name: '🆔 Discord ID',
                value: discordId,
                inline: true
              },
              {
                name: '👤 اسم المستخدم',
                value: discordName,
                inline: true
              },
              {
                name: '⏰ وقت التسجيل',
                value: new Date().toLocaleString('ar-EG'),
                inline: false
              }
            ],
            thumbnail: {
              url: 'https://cdn.discordapp.com/attachments/1234567890/discord_welcome_luxmotion_technical.png'
            },
            timestamp: new Date().toISOString()
          }]
        })
      });

      // Simulate loading time
      setTimeout(() => {
        setIsLoading(false);
        onLogin({ discordId, discordName });
      }, 2000);

    } catch (error) {
      console.error('Error sending to webhook:', error);
      setIsLoading(false);
      onLogin({ discordId, discordName }); // Continue anyway
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900 to-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Animated circuit background */}
      <div className="absolute inset-0 overflow-hidden">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1000 1000">
          {[...Array(20)].map((_, i) => (
            <motion.path
              key={i}
              d={`M${Math.random() * 1000},${Math.random() * 1000} L${Math.random() * 1000},${Math.random() * 1000}`}
              stroke="rgba(59, 130, 246, 0.3)"
              strokeWidth="1"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatType: "reverse",
                delay: i * 0.2
              }}
            />
          ))}
        </svg>
      </div>

      {/* Login form */}
      <motion.div
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10"
      >
        <Card className="w-96 bg-black/80 border-blue-500/50 backdrop-blur-sm">
          <CardHeader className="text-center">
            <motion.div
              animate={{ 
                textShadow: [
                  '0 0 10px #3b82f6',
                  '0 0 20px #3b82f6',
                  '0 0 10px #3b82f6'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <CardTitle className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                LuxMotion Mods
              </CardTitle>
            </motion.div>
            <p className="text-blue-300 mt-2">تسجيل الدخول الحصري</p>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-blue-300 font-semibold">Discord ID</label>
                <Input
                  type="text"
                  placeholder="أدخل Discord ID الخاص بك"
                  value={discordId}
                  onChange={(e) => setDiscordId(e.target.value)}
                  className="bg-gray-900/50 border-blue-500/50 text-white placeholder-gray-400 focus:border-blue-400"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-blue-300 font-semibold">اسم المستخدم</label>
                <Input
                  type="text"
                  placeholder="أدخل اسم المستخدم"
                  value={discordName}
                  onChange={(e) => setDiscordName(e.target.value)}
                  className="bg-gray-900/50 border-blue-500/50 text-white placeholder-gray-400 focus:border-blue-400"
                  required
                />
              </div>
              
              <Button
                type="submit"
                disabled={isLoading || !discordId || !discordName}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 transition-all duration-300"
              >
                {isLoading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                  />
                ) : (
                  'دخول إلى المتجر'
                )}
              </Button>
            </form>
            
            <div className="mt-6 text-center">
              <p className="text-gray-400 text-sm">
                مرحباً بك في متجر LuxMotion Mods الحصري
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default DiscordLogin;


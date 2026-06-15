import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:animate_do/animate_do.dart';

void main() {
  runApp(const PayBirrApp());
}

class PayBirrApp extends StatelessWidget {
  const PayBirrApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'PayBirr',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        brightness: Brightness.dark,
        primarySwatch: Colors.emerald,
        scaffoldBackgroundColor: Colors.black,
        textTheme: GoogleFonts.plusJakartaSansTextTheme(
          Theme.of(context).textTheme.apply(bodyColor: Colors.white, displayColor: Colors.white),
        ),
      ),
      home: const DashboardScreen(),
    );
  }
}

class DashboardScreen extends StatelessWidget {
  const DashboardScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.symmetric(horizontal: 20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const SizedBox(height: 20),
              Row(
                mainAxisAlignment: MainAxisAlignment.between,
                children: [
                  FadeInLeft(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text('Welcome back,', style: TextStyle(color: Colors.grey[400], fontSize: 14)),
                        const Text('Abebe Bikila', style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
                      ],
                    ),
                  ),
                  FadeInRight(
                    child: Container(
                      padding: const EdgeInsets.all(8),
                      decoration: BoxDecoration(color: Colors.white.withOpacity(0.05), borderRadius: BorderRadius.circular(12)),
                      child: const Icon(LucideIcons.bell, size: 24),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 30),
              FadeInUp(
                child: Container(
                  width: double.infinity,
                  padding: const EdgeInsets.all(24),
                  decoration: BoxDecoration(
                    gradient: const LinearGradient(colors: [Color(0xFF10B981), Color(0xFF059669)], begin: Alignment.topLeft, end: Alignment.bottomRight),
                    borderRadius: BorderRadius.circular(24),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        mainAxisAlignment: MainAxisAlignment.between,
                        children: [
                          const Text('Total Balance', style: TextStyle(color: Colors.white70)),
                          Icon(LucideIcons.eye, color: Colors.white.withOpacity(0.5), size: 18),
                        ],
                      ),
                      const SizedBox(height: 8),
                      const Text('ETB 24,500.00', style: TextStyle(fontSize: 32, fontWeight: FontWeight.bold)),
                      const SizedBox(height: 20),
                      Row(
                        children: [
                          _buildActionBtn(LucideIcons.send, 'Send'),
                          const SizedBox(width: 20),
                          _buildActionBtn(LucideIcons.plusCircle, 'Deposit'),
                          const SizedBox(width: 20),
                          _buildActionBtn(LucideIcons.qrCode, 'Scan'),
                        ],
                      )
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 40),
              const Text('Quick Services', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
              const SizedBox(height: 20),
              GridView.count(
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                crossAxisCount: 4,
                mainAxisSpacing: 20,
                children: [
                  _buildServiceItem(LucideIcons.smartphone, 'Top-up'),
                  _buildServiceItem(LucideIcons.droplets, 'Water'),
                  _buildServiceItem(LucideIcons.zap, 'Electric'),
                  _buildServiceItem(LucideIcons.wifi, 'Internet'),
                  _buildServiceItem(LucideIcons.tv, 'TV'),
                  _buildServiceItem(LucideIcons.bus, 'Ride'),
                  _buildServiceItem(LucideIcons.utensils, 'Food'),
                  _buildServiceItem(LucideIcons.moreHorizontal, 'More'),
                ],
              ),
              const SizedBox(height: 40),
              const Text('Recent Transactions', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
              const SizedBox(height: 20),
              ListView.builder(
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                itemCount: 3,
                itemBuilder: (context, index) {
                  return _buildTransactionItem(
                    ['Coffee Bloom', 'Ethio Telecom', 'Internal Transfer'][index],
                    ['- ETB 120.00', '+ ETB 500.00', '- ETB 1,200.00'][index],
                    ['Today, 10:24 AM', 'Yesterday, 4:15 PM', '2 days ago'][index],
                    [LucideIcons.coffee, LucideIcons.phone, LucideIcons.user][index],
                  );
                },
              ),
              const SizedBox(height: 20),
            ],
          ),
        ),
      ),
      bottomNavigationBar: BottomNavigationBar(
        backgroundColor: Colors.black,
        selectedItemColor: Colors.emerald,
        unselectedItemColor: Colors.grey,
        type: BottomNavigationBarType.fixed,
        items: const [
          BottomNavigationBarItem(icon: Icon(LucideIcons.home), label: 'Home'),
          BottomNavigationBarItem(icon: Icon(LucideIcons.wallet), label: 'Wallet'),
          BottomNavigationBarItem(icon: Icon(LucideIcons.pieChart), label: 'Insights'),
          BottomNavigationBarItem(icon: Icon(LucideIcons.user), label: 'Profile'),
        ],
      ),
    );
  }

  Widget _buildActionBtn(IconData icon, String label) {
    return Column(
      children: [
        Container(
          padding: const EdgeInsets.all(12),
          decoration: BoxDecoration(color: Colors.white.withOpacity(0.2), shape: BoxShape.circle),
          child: Icon(icon, color: Colors.white, size: 20),
        ),
        const SizedBox(height: 8),
        Text(label, style: const TextStyle(color: Colors.white, fontSize: 12)),
      ],
    );
  }

  Widget _buildServiceItem(IconData icon, String label) {
    return Column(
      children: [
        Container(
          padding: const EdgeInsets.all(12),
          decoration: BoxDecoration(color: Colors.white.withOpacity(0.05), borderRadius: BorderRadius.circular(16)),
          child: Icon(icon, color: Colors.emerald, size: 24),
        ),
        const SizedBox(height: 8),
        Text(label, style: const TextStyle(fontSize: 12)),
      ],
    );
  }

  Widget _buildTransactionItem(String title, String amount, String time, IconData icon) {
    return Container(
      margin: const EdgeInsets.only(bottom: 16),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(color: Colors.white.withOpacity(0.05), borderRadius: BorderRadius.circular(16)),
      child: Row(
        children: [
          Container(
            padding: const EdgeInsets.all(10),
            decoration: BoxDecoration(color: Colors.emerald.withOpacity(0.1), borderRadius: BorderRadius.circular(12)),
            child: Icon(icon, color: Colors.emerald, size: 20),
          ),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: const TextStyle(fontWeight: FontWeight.bold)),
                Text(time, style: TextStyle(color: Colors.grey[500], fontSize: 12)),
              ],
            ),
          ),
          Text(amount, style: TextStyle(fontWeight: FontWeight.bold, color: amount.startsWith('+') ? Colors.emerald : Colors.white)),
        ],
      ),
    );
  }
}

import 'dart:convert';
import 'dart:io';
import 'package:flutter/foundation.dart';
import 'package:http/http.dart' as http;

class ApiService {
  static String get baseUrl {
    if (kIsWeb) return 'http://localhost:3000';
    if (Platform.isAndroid) return 'http://192.168.10.11:3000';
    return 'http://localhost:3000';
  }

  static Future<Map<String, dynamic>> fetchProfile() async {
    try {
      final response = await http.get(Uri.parse('$baseUrl/api/profile'));
      if (response.statusCode == 200) {
        return json.decode(response.body);
      } else {
        throw Exception('Failed to load profile');
      }
    } catch (e) {
      // Fallback data if backend is down or unreachable
      return {
        "name": "Haddi (Offline)",
        "role": "Full Stack Developer",
        "bio":
            "Unable to connect to backend. Please ensure the Node.js server is running.",
      };
    }
  }

  static Future<List<dynamic>> fetchSkills() async {
    try {
      final response = await http.get(Uri.parse('$baseUrl/api/skills'));
      if (response.statusCode == 200) {
        return json.decode(response.body);
      } else {
        throw Exception('Failed to load skills');
      }
    } catch (e) {
      return [];
    }
  }
}

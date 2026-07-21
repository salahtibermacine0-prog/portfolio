import 'package:dio/dio.dart';

import '../models/story_request.dart';
import '../models/story_response.dart';

class StoryApiService {
  StoryApiService({Dio? dio})
      : _dio = dio ??
            Dio(
              BaseOptions(
                baseUrl: const String.fromEnvironment(
                  'API_BASE_URL',
                  defaultValue: 'http://10.0.2.2:8000',
                ),
                connectTimeout: const Duration(seconds: 20),
                receiveTimeout: const Duration(seconds: 90),
                headers: const {'Content-Type': 'application/json'},
              ),
            );

  final Dio _dio;

  Future<StoryResponse> generateStory(StoryRequest request) async {
    try {
      final response =
          await _dio.post<Map<String, dynamic>>('/generate-story', data: request.toJson());
      final body = response.data;
      if (body == null) {
        throw const StoryApiException('لم يتم استلام بيانات من الخادم.');
      }
      return StoryResponse.fromJson(body);
    } on DioException catch (error) {
      final serverMessage = error.response?.data;
      if (serverMessage is Map && serverMessage['detail'] != null) {
        throw StoryApiException(serverMessage['detail'].toString());
      }
      throw const StoryApiException('تعذر الاتصال بالخادم. يرجى المحاولة مجددًا.');
    }
  }
}

class StoryApiException implements Exception {
  const StoryApiException(this.message);

  final String message;

  @override
  String toString() => message;
}

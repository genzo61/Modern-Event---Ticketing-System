package com.event.ticketing.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.event.ticketing.dto.request.CategoryRequestDto;
import com.event.ticketing.dto.response.CategoryResponseDto;

@Service
public interface CategoryService {
    CategoryResponseDto createCategory(CategoryRequestDto categoryRequestDto);

    CategoryResponseDto getCategoryById(Long id);

    List<CategoryResponseDto> getAllCategories();

    CategoryResponseDto updateCategory(Long id, CategoryRequestDto categoryRequestDto);

    void deleteCategory(Long id);
}

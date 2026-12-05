package com.netcomp.back_main.catalog.brand.service;

import com.netcomp.back_main.catalog.brand.api.request.CreateBrandRequest;
import com.netcomp.back_main.catalog.brand.api.response.BrandResponse;
import com.netcomp.back_main.catalog.brand.domain.Brand;
import com.netcomp.back_main.catalog.brand.repository.BrandRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class BrandServiceTest {

    @Mock
    private BrandRepository brandRepository;

    @InjectMocks
    private BrandService brandService;

    @Test
    void getBrands_returnsOrderedBrandList() {
        when(brandRepository.findAllByOrderByNameAsc())
                .thenReturn(List.of(new Brand("asus", "ASUS"), new Brand("logitech", "Logitech")));

        List<BrandResponse> result = brandService.getBrands();

        assertEquals(2, result.size());
    }

    @Test
    void createBrand_withValidData_savesAndReturnsBrand() {
        CreateBrandRequest request = new CreateBrandRequest("Corsair", "corsair");
        when(brandRepository.existsBySlug("corsair")).thenReturn(false);
        when(brandRepository.existsByNameIgnoreCase("Corsair")).thenReturn(false);
        when(brandRepository.save(any(Brand.class))).thenAnswer(inv -> inv.getArgument(0));

        BrandResponse response = brandService.createBrand(request);

        assertNotNull(response);
        verify(brandRepository).save(any(Brand.class));
    }

    @Test
    void createBrand_withBlankName_throwsBadRequest() {
        CreateBrandRequest request = new CreateBrandRequest("   ", null);

        ResponseStatusException ex = assertThrows(
                ResponseStatusException.class,
                () -> brandService.createBrand(request)
        );

        assertEquals(HttpStatus.BAD_REQUEST, ex.getStatusCode());
        verify(brandRepository, never()).save(any());
    }

    @Test
    void createBrand_withSpecialCharactersOnly_throwsBadRequest() {
        CreateBrandRequest request = new CreateBrandRequest("$$$###", null);

        ResponseStatusException ex = assertThrows(
                ResponseStatusException.class,
                () -> brandService.createBrand(request)
        );

        assertEquals(HttpStatus.BAD_REQUEST, ex.getStatusCode());
    }

    @Test
    void createBrand_withDuplicateName_throwsConflict() {
        CreateBrandRequest request = new CreateBrandRequest("ASUS", "asus");
        when(brandRepository.existsBySlug("asus")).thenReturn(false);
        when(brandRepository.existsByNameIgnoreCase("ASUS")).thenReturn(true);

        ResponseStatusException ex = assertThrows(
                ResponseStatusException.class,
                () -> brandService.createBrand(request)
        );

        assertEquals(HttpStatus.CONFLICT, ex.getStatusCode());
    }

    @Test
    void deleteBrand_withAssociatedProducts_throwsConflict() {
        UUID id = UUID.randomUUID();
        when(brandRepository.findById(id)).thenReturn(Optional.of(new Brand("asus", "ASUS")));
        when(brandRepository.countProductsByBrandId(id)).thenReturn(3L);

        ResponseStatusException ex = assertThrows(
                ResponseStatusException.class,
                () -> brandService.deleteBrand(id)
        );

        assertEquals(HttpStatus.CONFLICT, ex.getStatusCode());
        verify(brandRepository, never()).delete(any());
    }

    @Test
    void deleteBrand_whenNotFound_throwsNotFound() {
        UUID id = UUID.randomUUID();
        when(brandRepository.findById(id)).thenReturn(Optional.empty());

        ResponseStatusException ex = assertThrows(
                ResponseStatusException.class,
                () -> brandService.deleteBrand(id)
        );

        assertEquals(HttpStatus.NOT_FOUND, ex.getStatusCode());
    }
}

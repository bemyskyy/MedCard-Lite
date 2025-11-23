package com.medcard.backend.service;

import com.lowagie.text.*;
import com.lowagie.text.pdf.BaseFont;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import com.medcard.backend.dto.PatientDto;
import com.medcard.backend.dto.VisitDto;
import org.springframework.stereotype.Service;

import java.awt.Color;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
public class PdfGeneratorService {

    public ByteArrayInputStream generatePatientHistory(PatientDto patient, List<VisitDto> visits) {
        Document document = new Document();
        ByteArrayOutputStream out = new ByteArrayOutputStream();

        try {
            PdfWriter.getInstance(document, out);
            document.open();

            String fontPath = getClass().getClassLoader().getResource("fonts/arial.ttf").toString();
            BaseFont bf = BaseFont.createFont(fontPath, BaseFont.IDENTITY_H, BaseFont.EMBEDDED);

            Font titleFont = new Font(bf, 18, Font.BOLD);
            Font normalFont = new Font(bf, 12, Font.NORMAL);
            Font boldFont = new Font(bf, 12, Font.BOLD);

            Paragraph title = new Paragraph("Медицинская выписка", titleFont);
            title.setAlignment(Element.ALIGN_CENTER);
            document.add(title);
            document.add(new Paragraph("\n"));

            document.add(new Paragraph("ФИО Пациента: " + patient.getLastName() + " " + patient.getFirstName() + " " + patient.getMiddleName(), normalFont));
            document.add(new Paragraph("Дата рождения: " + patient.getBirthDate(), normalFont));
            document.add(new Paragraph("Полис ОМС: " + patient.getPolicyNumber(), normalFont));
            document.add(new Paragraph("\n"));

            PdfPTable table = new PdfPTable(4);
            table.setWidthPercentage(100);
            table.setWidths(new int[]{3, 4, 4, 4});

            addTableHeader(table, "Дата", boldFont);
            addTableHeader(table, "Врач", boldFont);
            addTableHeader(table, "Диагноз", boldFont);
            addTableHeader(table, "Лечение", boldFont);

            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd.MM.yyyy");

            for (VisitDto visit : visits) {
                addCell(table, visit.getVisitDate().format(formatter), normalFont);
                addCell(table, visit.getDoctorName(), normalFont);
                addCell(table, visit.getDiagnosis(), normalFont);
                addCell(table, visit.getTreatment(), normalFont);
            }

            document.add(table);

            document.add(new Paragraph("\n\n"));
            Paragraph footer = new Paragraph("Врач: _________________ / Подпись", normalFont);
            footer.setAlignment(Element.ALIGN_RIGHT);
            document.add(footer);

            document.add(new Paragraph("\nДата выдачи: " + java.time.LocalDate.now().format(formatter), normalFont));

            document.close();

        } catch (DocumentException | IOException e) {
            throw new RuntimeException("Ошибка при создании PDF: " + e.getMessage());
        }

        return new ByteArrayInputStream(out.toByteArray());
    }

    private void addTableHeader(PdfPTable table, String title, Font font) {
        PdfPCell header = new PdfPCell();
        header.setBackgroundColor(Color.LIGHT_GRAY);
        header.setPadding(5);
        header.setPhrase(new Phrase(title, font));
        table.addCell(header);
    }

    private void addCell(PdfPTable table, String text, Font font) {
        PdfPCell cell = new PdfPCell(new Phrase(text, font));
        cell.setPadding(5);
        table.addCell(cell);
    }
}
